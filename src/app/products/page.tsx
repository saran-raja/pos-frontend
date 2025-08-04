"use client";
import { useEffect, useState } from "react";
import {
  Button,
  Drawer,
  Modal,
  Popconfirm,
  Space,
  Table,
  Tag,
  Upload,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import CreateProductForm from "@/components/form/CreateProductForm";
import CreateCategoryModal from "@/components/form/CreateCategoryModal";
import MainLayout from "@/components/template/MainLayout";
import { decodeJwtToken } from "../utils/jwtUtils";
import { AppDispatch, RootState } from "@/state";
import { useDispatch, useSelector } from "react-redux";
import {
  DeleteOutlined,
  EditOutlined,
  UploadOutlined,
} from "@ant-design/icons";

import {
  createProductCategoryApi,
  getAllProductByCompanyApi,
  getProductCategoryByCompany,
  importProductsApi,
  newProductApi,
} from "@/state/Products/api";
import { notification } from "@/components/ui-components/notification";
import { StyledTableWrapper } from "./style";
import { getAuthInfo } from "../utils/authUtils";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [isCategoryModalOpen, setCategoryModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { allProducts, loading } = useSelector(
    (state: RootState) => state.product
  );

  const fetchProducts = async () => {
    // const token = localStorage.getItem("auth_token");
    // const decoded = token ? decodeJwtToken(token) : null;
    // const tenantId = decoded?.tenantId;
    const auth = getAuthInfo();

    if (auth) {
      try {
        const response = await dispatch(
          getAllProductByCompanyApi({ pathParam: { tenantId:auth.tenantId } })
        ).unwrap();

        setProducts(response.body);
        console.log("Products =>", response.body);
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    }
  };

  const handleCreateProduct = async (values: any) => {
    try {
    const auth = getAuthInfo();

      if (!auth) {
        return notification({
          type: "error",
          message: "Tenant not found",
          description: "Please login again.",
        });
      }

      const bodyParam = {
        ...values,
        categoryGuuid: values.guuid,
      };
      const response = await dispatch(
        newProductApi({ pathParam: { tenantId: auth?.tenantId }, bodyParam })
      ).unwrap();

      notification({
        type: "success",
        message: "Product Created",
        description:
          response?.message ?? "The product was created successfully.",
      });

      setProductModalOpen(false);
      await fetchProducts();
    } catch (error: any) {
      notification({
        type: "error",
        message: "Product Creation Failed",
        description:
          error?.message ?? "Something went wrong while creating the product.",
      });
    }
  };

  const fetchCategories = async () => {
    // const token = localStorage.getItem("auth_token");
    // const decoded = token ? decodeJwtToken(token) : null;
    // const tenantId = decoded?.tenantId;
    const auth = getAuthInfo();

    if (auth) {
      try {
        const response = await dispatch(
          getProductCategoryByCompany({ pathParam: { tenantId:auth.tenantId } })
        ).unwrap();
        setCategories(response.body);
        console.log("Categories =>>", response.body);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [dispatch]);


  const handleCreateCategory = async (values: any) => {
    try {
      // const token = localStorage.getItem("auth_token");
      // const decoded = token ? decodeJwtToken(token) : null;
      // const tenantId = decoded?.tenantId;

          const auth = getAuthInfo();

      const payload = {
        categoryName: values?.category_name,
      };
      console.log("tenantId == >", auth?.tenantId);
      const response = await dispatch(
        createProductCategoryApi({
          pathParam: { tenantId:auth?.tenantId },
          bodyParam: payload,
        })
      ).unwrap();
      console.log(response?.message);
      notification({
        type: "success",
        message: response?.message ?? "product Category created Successful",
        description: "product Category created Successful.",
      });
      setCategoryModalOpen(false);
      await fetchCategories();
      console.log(response);
    } catch (err: any) {
      notification({
        type: "error",
        message: "Login Failed",
        description: err?.message ?? "Failed to create category",
      });
    }
  };
  const handleImportExcel = async (file: File) => {
    // const token = localStorage.getItem("auth_token");
    // const decoded = token ? decodeJwtToken(token) : null;
    // const tenantId = decoded?.tenantId;
    const auth = getAuthInfo();

    if (!auth) {
      return notification({
        type: "error",
        message: "Tenant not found",
        description: "Please log in again.",
      });
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await dispatch(
        importProductsApi({
          pathParam: { tenantId:auth.tenantId },
          bodyParam: formData,
        })
      ).unwrap();

      notification({
        type: "success",
        message: "Import Successful",
        description: response?.message ?? "Products imported successfully.",
      });

      await fetchProducts();
    } catch (err: any) {
      notification({
        type: "error",
        message: "Import Failed",
        description: err?.message ?? "Failed to import product file.",
      });
    }
  };

  const columns: ColumnsType<any> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      fixed: "left",
      width: 200,
    },
    {
      title: "Description",
      dataIndex: "description",
      fixed: "left",
      key: "description",
      width: 150,
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
      fixed: "left",
      width: 150,
    },
    {
      title: "Unit",
      dataIndex: "unit",
      key: "unit",
      width: 150,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 150,
    },
    {
      title: "Minimum Stock",
      dataIndex: "minStock",
      key: "minStock",
      width: 150,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      width: 200,
      render: (category: string) => category || "—",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      width: 150,
      render: (isActive: boolean) => (
        <Tag color={isActive ? "success" : "error"}>
          {isActive ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 200,
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} />
          <Popconfirm
            title="Are you sure to delete this product?"
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" icon={<DeleteOutlined />} danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <MainLayout title="Products" contentStyle={{ margin: "20px" }}>
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 15,
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            <h2>Product List</h2>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <Upload
              accept=".xlsx, .xls"
              showUploadList={false}
              beforeUpload={(file) => {
                handleImportExcel(file);
                return false;
              }}
            >
              <Button icon={<UploadOutlined />}>Import Excel</Button>
            </Upload>

            <Button type="primary" onClick={() => setProductModalOpen(true)}>
              + Add Product
            </Button>
            <div>
              <input
                type="file"
                accept=".xlsx, .xls"
                id="excel-upload"
                hidden
                onChange={(e) => {}}
              />
            </div>
          </div>
        </div>
        <StyledTableWrapper>
          <Table
            rowSelection={{
              selectedRowKeys,
              onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
            }}
            columns={columns}
            dataSource={products}
            rowKey="productId"
            style={{ marginTop: 16 }}
            // bordered
            loading={loading}
            scroll={{ x: 1200 }}
          />
        </StyledTableWrapper>
        <Drawer
          title="Add Product"
          open={isProductModalOpen}
          onClose={() => setProductModalOpen(false)}
          width={580}
          destroyOnClose
        >
          <CreateProductForm
            categories={categories}
            onSubmit={handleCreateProduct}
            onCreateCategory={() => setCategoryModalOpen(true)}
          />
        </Drawer>

        <CreateCategoryModal
          open={isCategoryModalOpen}
          onClose={() => setCategoryModalOpen(false)}
          onCreate={handleCreateCategory}
        />
      </div>
    </MainLayout>
  );
}
