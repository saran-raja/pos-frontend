"use client";

import { Button, Form, Input, InputNumber, Select } from "antd";
import React from "react";

const { Option } = Select;

export default function UserForm({ onFinish, initialValues = {}, isSubmitting = false }: any) {
  const [form] = Form.useForm();

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={(values) => {
        onFinish(values);
        form.resetFields();
      }}
    >
      <Form.Item
        name="name"
        label="User Name"
        rules={[{ required: true, message: "Please enter the user name" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Please enter the email" },
          { type: "email", message: "Enter a valid email" },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="role"
        label="Role"
        rules={[{ required: true, message: "Please select a role" }]}
      >
        <Select placeholder="Select a role">
          <Option value="ROLE_EMPLOYEE">ROLE_EMPLOYEE</Option>
          <Option value="ROLE_ADMIN">ROLE_ADMIN</Option>
          <Option value="ROLE_ROOT_ADMIN">ROLE_ROOT_ADMIN</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="salary"
        label="Salary"
        rules={[{ required: true, message: "Please enter the salary" }]}
      >
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block loading={isSubmitting}>
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
}
