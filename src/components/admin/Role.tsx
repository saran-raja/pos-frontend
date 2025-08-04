"use client";

import { Table, Tag, Button } from "antd";
import AntButton from "../ui-components/Button";

interface Role {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

interface Props {
  roles: Role[];
  loading: boolean;
  onAddRoleClick: () => void;
}

export default function RoleTable({ roles, loading, onAddRoleClick }: Props) {
  const columns = [
    {
      title: "Role Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) =>
        isActive ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>,
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
        <h2>Roles</h2>
        <AntButton type="primary" onClick={onAddRoleClick}>
          + Add Role
        </AntButton>
      </div>
      <Table
        columns={columns}
        dataSource={roles}
        rowKey="id"
        loading={loading}
      />
    </>
  );
}
