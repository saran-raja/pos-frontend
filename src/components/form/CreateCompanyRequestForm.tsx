"use client";

import { Form, Input } from "antd";
import { useState } from "react";
import AntButton from "@/components/ui-components/Button";
import { createCompanyApi } from "@/state/Admin/api";
import { AppDispatch } from "@/state";
import { useDispatch } from "react-redux";

interface Props {
  onSuccess: () => void;
}

export default function CreateCompanyRequestForm({ onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const payload = {
        companyName: values.companyName,
        communication: {
          email: values.email,
          phoneNumber: values.phoneNumber,
          website: values.website,
        },
      };

      console.log("Submitted payload:", payload);

      const response = await dispatch(
        createCompanyApi({ bodyParam: payload })
      ).unwrap();

      form.resetFields();
      onSuccess();
    } catch (error) {
      console.error("Failed to create company:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      name="create-company"
      onFinish={onFinish}
      layout="vertical"
    >
      <Form.Item
        label="Company Name"
        name="companyName"
        rules={[{ required: true, message: "Please enter company name" }]}
      >
        <Input placeholder="Enter company name" />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Please enter email" },
          { type: "email", message: "Invalid email format" },
        ]}
      >
        <Input placeholder="Enter email address" />
      </Form.Item>

      <Form.Item
        label="Phone Number"
        name="phoneNumber"
        rules={[
          { required: true, message: "Please enter phone number" },
          { pattern: /^\d{10,15}$/, message: "Enter valid phone number" },
        ]}
      >
        <Input placeholder="Enter phone number" />
      </Form.Item>

      <Form.Item
        label="Website"
        name="website"
        rules={[
          { required: true, message: "Please enter website" },
          { type: "url", message: "Enter a valid URL (https://...)" },
        ]}
      >
        <Input placeholder="https://example.com" />
      </Form.Item>

      <Form.Item>
        <AntButton type="primary" htmlType="submit" loading={loading}>
          Create Company
        </AntButton>
      </Form.Item>
    </Form>
  );
}
