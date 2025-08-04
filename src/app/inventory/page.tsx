"use client";

import {
  Table,
  Typography,
  Tag,
  Space,
  Button,
  Popconfirm,
  message,
  Drawer,
} from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import MainLayout from "@/components/template/MainLayout";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { fetchInventoryByCompanyApi } from "@/state/Inventory/api";
import { AppDispatch, RootState } from "@/state";
import { useDispatch, useSelector } from "react-redux";
import { decodeJwtToken } from "../utils/jwtUtils";
import InventoryLogForm from "@/components/form/InventoryLogForm";
import { getSupplierByCompanyApi } from "@/state/Supplier/api";
import { StyledTableWrapper } from "../products/style";

const { Title } = Typography;

export default function InventoryTable() {
  const dispatch = useDispatch<AppDispatch>();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const inventoryLoading = useSelector(
    (state: RootState) => state.inventory.loading
  );
  const supplierLoading = useSelector(
    (state: RootState) => state.supplier.loading
  );

  const fetchInventory = async () => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;

    if (tenantId) {
      try {
        const response = await dispatch(
          fetchInventoryByCompanyApi({ pathParam: { tenantId } })
        ).unwrap();
        setData(response.body);
        console.log("Inventory fetched =>>", response.body);
      } catch (error) {
        console.error("Failed to fetch inventory", error);
      }
    }
  };

  useEffect(() => {
    const fetchSuppliers = async () => {
      const token = localStorage.getItem("auth_token");
      const decoded = token ? decodeJwtToken(token) : null;
      const tenantId = decoded?.tenantId;

      if (tenantId) {
        try {
          await dispatch(
            getSupplierByCompanyApi({ pathParam: { tenantId } })
          ).unwrap();
        } catch (error) {
          console.error("Failed to fetch suppliers", error);
        }
      }
    };

    fetchSuppliers();
    fetchInventory();
  }, [dispatch]);

  const columns = [
    {
      title: "Product Name",
      dataIndex: "productName",
      key: "productName",
    },
    {
      title: "Quantity in Stock",
      dataIndex: "quantityInStock",
      key: "quantityInStock",
      render: (_: any, record: any) => (
        <Tag color={record.quantityInStock < record.minStock ? "red" : "green"}>
          {record.quantityInStock}
        </Tag>
      ),
    },
    {
      title: "Last Restocked",
      dataIndex: "lastRestocked",
      key: "lastRestocked",
      render: (date: string) => dayjs(date).format("DD MMM YYYY, hh:mm A"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} />
          <Popconfirm
            title="Are you sure to delete this item?"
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
    <MainLayout title="Inventory" contentStyle={{ margin: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Title level={4}>Inventory List</Title>
        <Button type="primary" onClick={() => setIsAddModalOpen(true)}>
          + Add Inventory Stock
        </Button>
      </div>
      <StyledTableWrapper>
      <Table
        rowKey={(record) => record.productName}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
        }}
        dataSource={data}
        columns={columns}
        bordered
        loading={inventoryLoading}
        pagination={{ pageSize: 10 }}
      /></StyledTableWrapper>
      <Drawer
        title="Add Inventory Stock"
        open={isAddModalOpen}
        width={500}
        footer={null}
        destroyOnClose
        onClose={() => setIsAddModalOpen(false)}
      >
        <InventoryLogForm
          onSuccess={() => {
            setIsAddModalOpen(false);
            fetchInventory();
          }}
        />
      </Drawer>
    </MainLayout>
  );
}
