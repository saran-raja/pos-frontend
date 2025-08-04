"use client";

import { useEffect, useState } from "react";
import { Button, Drawer, Modal, Table } from "antd";
import MainLayout from "@/components/template/MainLayout";
import { decodeJwtToken } from "../utils/jwtUtils";
import { AppDispatch } from "@/state";
import { useDispatch } from "react-redux";
import {
  createSupplierApi,
  getSupplierByCompanyApi,
} from "@/state/Supplier/api";
import { notification } from "@/components/ui-components/notification";
import CreateSupplierForm from "@/components/form/CreateSupplierForm";
import Title from "antd/es/typography/Title";
import { StyledTableWrapper } from "../products/style";

export default function SupplierPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [isSupplierModalOpen, setSupplierModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const fetchSuppliers = async () => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;

    if (tenantId) {
      try {
        const response = await dispatch(
          getSupplierByCompanyApi({ pathParam: { tenantId } })
        ).unwrap();
        setSuppliers(response.body);
      } catch (error) {
        console.error("Failed to fetch suppliers", error);
      }
    }
  };

  const handleCreateSupplier = async (values: any) => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;

    if (!tenantId) {
      return notification({
        type: "error",
        message: "Tenant not found",
        description: "Please login again.",
      });
    }

    const payload = {
      name: values.name,
      contactName: values.contactName,
      phone: values.phone,
      email: values.email,
      address: values.address,
    };

    try {
      const response = await dispatch(
        createSupplierApi({ pathParam: { tenantId }, bodyParam: payload })
      ).unwrap();

      notification({
        type: "success",
        message: "Supplier Created",
        description:
          response?.message ?? "The supplier was added successfully.",
      });

      setSupplierModalOpen(false);
      await fetchSuppliers();
    } catch (error: any) {
      notification({
        type: "error",
        message: "Supplier Creation Failed",
        description:
          error?.message ?? "Something went wrong while creating the supplier.",
      });
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, [dispatch]);

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Contact Name", dataIndex: "contactName", key: "contactName" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Address", dataIndex: "address", key: "address" },
  ];

  return (
    <MainLayout title="Suppliers" contentStyle={{ margin: "20px" }}>
      <div>
        {/* <h2>Supplier List</h2> */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Title level={4}>Supplier List</Title>
          <Button type="primary" onClick={() => setSupplierModalOpen(true)}>
            + Add Supplier
          </Button>
        </div>
        <StyledTableWrapper>
          <Table
            // rowSelection={{
            //   selectedRowKeys,
            //   onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
            // }}
            columns={columns}
            dataSource={suppliers}
            rowKey="id"
            style={{ marginTop: 16 }}
            bordered
          />
        </StyledTableWrapper>
        <Drawer
          title="Add Supplier"
          open={isSupplierModalOpen}
          onClose={() => setSupplierModalOpen(false)}
          width={500}
          destroyOnClose
        >
          <CreateSupplierForm onSubmit={handleCreateSupplier} />
        </Drawer>
      </div>
    </MainLayout>
  );
}
