"use client";

import { Form, Input } from "antd";
import AntButton from "@/components/ui-components/Button";

interface Props {
  onSubmit: (values: any) => void;
}

export default function CreateSupplierForm({ onSubmit }: Props) {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    onSubmit(values);
    form.resetFields();
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <Form.Item label="Name" name="name" rules={[{ required: true }]}>
        <Input placeholder="Supplier Name" />
      </Form.Item>

      <Form.Item label="Contact Name" name="contactName">
        <Input placeholder="Contact Person Name" />
      </Form.Item>

      <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
        <Input placeholder="Phone Number" />
      </Form.Item>

      <Form.Item label="Email" name="email">
        <Input placeholder="Email Address" />
      </Form.Item>

      <Form.Item label="Address" name="address">
        <Input.TextArea placeholder="Full Address" rows={3} />
      </Form.Item>

      <Form.Item>
        <AntButton type="primary" htmlType="submit">
          Create Supplier
        </AntButton>
      </Form.Item>
    </Form>
  );
}
