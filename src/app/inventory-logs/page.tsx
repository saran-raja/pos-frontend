"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MainLayout from "@/components/template/MainLayout";
import { AppDispatch, RootState } from "@/state";
import { Table, Spin, Tag, Typography } from "antd";
import { decodeJwtToken } from "../utils/jwtUtils";
import { fetchInventoryTransactionByCompanyApi } from "@/state/InventoryTransaction/api";
import { StyledTableWrapper } from "../products/style";

export default function InventoryLogs() {
  const dispatch = useDispatch<AppDispatch>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { Title } = Typography;

  const { transactions, loading } = useSelector(
    (state: RootState) => state.inventoryTransaction
  );

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;

    if (tenantId) {
      dispatch(
        fetchInventoryTransactionByCompanyApi({ pathParam: { tenantId } })
      );
    }
  }, [dispatch]);

  const columns = [
    { title: "Product", dataIndex: "productName", key: "productName" },
    { title: "Supplier", dataIndex: "supplierName", key: "supplierName" },
    {
      title: "Type",
      dataIndex: "transactionType",
      key: "transactionType",
      render: (Type: String) => (
        <Tag color={Type == "OUT" ? "red" : "green"}>{Type}</Tag>
      ),
    },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Employee", dataIndex: "employeeName", key: "employeeName" },

    {
      title: "Date",
      dataIndex: "transactionDate",
      key: "transactionDate",
      render: (date: string) => new Date(date).toLocaleString(),
    },
  ];

  return (
    <MainLayout title="Inventory Logs" contentStyle={{ margin: "20px" }}>
      <Title level={4}>Inventory Transactions</Title>
      <StyledTableWrapper>
      <Table
        rowSelection={{
          selectedRowKeys,
          onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
        }}
        loading={loading}
        dataSource={transactions}
        columns={columns}
        bordered
        rowKey={(record) => `${record.productName}-${record.transactionDate}`}
      /></StyledTableWrapper>
    </MainLayout>
  );
}
