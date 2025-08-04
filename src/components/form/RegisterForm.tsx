"use client";

import { Form, Row, Col } from "antd";
import Input from "@/components/ui-components/Input/Input";
import AntButton from "@/components/ui-components/Button";
import { useState, useEffect } from "react";
import { FormInstance } from "antd/es/form";

interface AuthFormProps {
  onSubmit: (values: any) => void;
  onCompanyIdValidate: (companyId: string) => void;
  loading: boolean;
  error?: string | null;
  formDisabled: boolean;
  email?: string;
  form: FormInstance;
}

const RegisterForm = ({
  onSubmit,
  onCompanyIdValidate,
  loading,
  error,
  formDisabled,
  email,
  form,
}: AuthFormProps) => {
  const [verifying, setVerifying] = useState(false);

  const handleVerify = async () => {
    const companyId = form.getFieldValue("companyCode");
    if (!companyId) return;
    setVerifying(true);
    await onCompanyIdValidate(companyId);
    setVerifying(false);
  };

  return (
    <Form layout="vertical" onFinish={onSubmit} form={form}>
      <Form.Item label="Company ID" required style={{ marginBottom: 8 }}>
        <Row gutter={8}>
          <Col span={16}>
            <Form.Item
              name="companyCode"
              noStyle
              rules={[{ required: true, message: "Please enter your Company ID" }]}
            >
              <Input placeholder="Enter your company ID" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <AntButton type="primary" onClick={handleVerify} loading={verifying} block>
              Verify
            </AntButton>
          </Col>
        </Row>
      </Form.Item>

      <Form.Item
        name="name"
        label="Full Name"
        rules={[{ required: true, message: "Please enter your name" }]}
      >
        <Input disabled={formDisabled} placeholder="Your full name" />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[{ required: true, type: "email" }]}
      >
        <Input disabled value={email} placeholder="Email from company" />
      </Form.Item>

      <Form.Item
        name="password"
        label="Password"
        rules={[
          { required: true, min: 6, message: "Password must be at least 6 characters" },
        ]}
      >
        <Input.Password disabled={formDisabled} />
      </Form.Item>

      <Form.Item
        name="confirm"
        label="Confirm Password"
        dependencies={["password"]}
        rules={[
          { required: true, message: "Please confirm your password" },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("Passwords do not match!"));
            },
          }),
        ]}
      >
        <Input.Password disabled={formDisabled} />
      </Form.Item>

      <Form.Item>
        <AntButton
          type="primary"
          htmlType="submit"
          block
          loading={loading}
          disabled={formDisabled}
        >
          Register
        </AntButton>
      </Form.Item>
    </Form>
  );
};

export default RegisterForm;
