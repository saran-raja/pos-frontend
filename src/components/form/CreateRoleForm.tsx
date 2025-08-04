"use client";

import { Form, Input } from "antd";
import AntButton from "../ui-components/Button";

interface Props {
  onSubmit: (values: any) => void;
  loading: boolean;
}

export default function CreateRoleForm({ onSubmit, loading }: Props) {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <Form.Item name="roleName" label="Role Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true, message: "Please enter description" }]}
      >
        <Input.TextArea rows={3} placeholder="Enter role description" />
      </Form.Item>

      <Form.Item>
        <AntButton type="primary" htmlType="submit" loading={loading}>
          Create Role
        </AntButton>
      </Form.Item>
    </Form>
  );
}
