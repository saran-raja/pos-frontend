"use client";

import { Form } from "antd";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/state";
import { notification } from "../ui-components/notification";
import AntButton from "../ui-components/Button";
import Input from "../ui-components/Input/Input";
import { loginUserApi } from "@/state/Login/api";
import form from "antd/es/form";
// import { loginUserApi } from "@/state/login/api"; // Implement this based on your setup
interface AuthFormProps {
  onSubmit: (values: any) => void;
  loading: boolean;
  error?: string | null;
}
export default function LoginForm ({ onSubmit, loading, error }:AuthFormProps){
 
  return (
     <Form  layout="vertical" onFinish={onSubmit}>
      <Form.Item
        name="email"
        label="Email"
        rules={[{ required: true, type: "email", message: "Enter a valid email" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="password"
        label="Password"
        rules={[{ required: true, message: "Password is required" }]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item>
        <AntButton type="primary" htmlType="submit" loading={loading} block>
          Login
        </AntButton>
      </Form.Item>
    </Form>
  );
};

