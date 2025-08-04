"use client";

import LoginForm from "@/components/form/LoginForm";
import { notification } from "@/components/ui-components/notification";
import { AppDispatch } from "@/state";
import { loginUserApi } from "@/state/Login/api";
import { Form } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { Wrapper, StyledCard, FooterText, RegisterLink } from "./style";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();

  interface LoginFields {
    email: string;
    password: string;
  }

  const handleFinish = async (values: LoginFields) => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        email: values.email,
        password: values.password,
      };

      const response = await dispatch(
        loginUserApi({ bodyParam: payload })
      ).unwrap();

      localStorage.setItem("auth_token", response.body.token);
      router.replace("/dashboard");

      notification({
        type: "success",
        message: "Login Successful",
        description: "You are now logged in.",
      });

      form.resetFields();
    } catch (err: any) {
      setError(err?.message || "Login failed");
      notification({
        type: "error",
        message: "Login Failed",
        description: err?.message || "Invalid credentials",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Wrapper>
      <StyledCard title="Login">
        <LoginForm onSubmit={handleFinish} loading={loading} error={error} />
        <FooterText>
          Don’t have an account?{" "}
          <RegisterLink href="/auth/register">Register</RegisterLink>
        </FooterText>
      </StyledCard>
    </Wrapper>
  );
}
