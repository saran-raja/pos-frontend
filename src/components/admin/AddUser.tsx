"use client";

import { Button, Drawer, Popconfirm, Space, Table, Tag } from "antd";
import AntButton from "../ui-components/Button";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import UserForm from "../form/UserForm";

export default function AddUser() {
  const [drawerVisible, setDrawerVisible] = useState(false);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Saran",
      role: "ROLE_EMPLOYEE",
      salary: "18000.00",
    },
  ]);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const handleAddUser = (values: any) => {
    const newUser = {
      id: Date.now(),
      ...values,
    };
    setUsers([...users, newUser]);
    setDrawerVisible(false);
  };

  const columns = [
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Salary",
      dataIndex: "salary",
      key: "salary",
    },
    // {
    //   title: "Status",
    //   dataIndex: "isActive",
    //   key: "isActive",
    //   render: (isActive: boolean) =>
    //     isActive ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>,
    // },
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
    <>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h2>User</h2>
        <Button type="primary" onClick={() => setDrawerVisible(true)}>
          + Add User
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
      />
      <Drawer
        title="Add New User"
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        width={500}
        destroyOnClose
      >
        <UserForm onFinish={handleAddUser} />
      </Drawer>
    </>
  );
}
