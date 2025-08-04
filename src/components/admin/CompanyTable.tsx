"use client";
import { Table, Tag } from "antd";
import AntButton from "../ui-components/Button";
interface Props {
  companies: any[];
  loading: boolean;
  onCreateClick: () => void;
}

const CompanyTable = ({ companies, loading,onCreateClick  }: Props) => {
  const companyColumns = [
    {
      title: "Customer ID",
      dataIndex: "customerId",
      key: "customerId",
    },
    {
      title: "Company Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Is Active",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) =>
        isActive ? (
          <Tag color="green">Active</Tag>
        ) : (
          <Tag color="red">Inactive</Tag>
        ),
    },
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 16,
        }}
      >
        <AntButton
          type="primary"
          onClick={onCreateClick}
          // onClick={() => setSelectedTab("createCompany")}
        >
          + Create Company
        </AntButton>
      </div>

      <Table
        columns={companyColumns}
        dataSource={companies.map((c) => ({
          key: c.id,
          customerId: c.companyCode,
          name: c.companyName,
          email: c?.email || "N/A",
          isActive: c.isActive,
        }))}
        pagination={{ pageSize: 5 }}
        bordered
         loading={loading}
      />
    </>

  );
};

export default CompanyTable;
