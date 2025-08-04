"use client";

import RegisterForm from "@/components/form/RegisterForm";
import { Wrapper, StyledCard, FooterText, LoginLink } from "./style";
import { useDispatch } from "react-redux";
import { registerUserApi, validateCompanyApi } from "@/state/register/api";
import { Form } from "antd";
import { notification } from "@/components/ui-components/notification";
import { AppDispatch } from "@/state";
import { useState } from "react";

export default function Register() {
  const [formDisabled, setFormDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState<string | undefined>(undefined);

  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();

  const handleFinish = async (values: any) => {
    try {
      setLoading(true);
      setError(null);

      const payload = {
        username: values.name,
        email: values.email,
        password: values.password,
        companyCode:values.companyCode,
        roleId:2
      };

      await dispatch(registerUserApi({ bodyParam: payload })).unwrap();

      notification({
        type: "success",
        message: "Registered Successfully",
        description: "Registered Successfully!",
      });

      form.resetFields();
      setFormDisabled(true);
      setEmail(undefined);
    } catch (err: any) {
      setError(err?.message || "Registration failed");
      notification({
        type: "error",
        message: "Registration Failed",
        description: err?.message || "Something went wrong!",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCompanyIdValidation = async (companyCode: string) => {
    try {
      const res = await dispatch(validateCompanyApi({ queryParam: { companyCode } })).unwrap();
      const company = res.body;
     
      if (!company || !company.isActive) {
        notification({
          type: "error",
          message: "Invalid Company",
          description: "Company not found or inactive",
        });
        setFormDisabled(true);
        return;
      }

      if (company.hasRootUser) {
        notification({
          type: "warning",
          message: "Root User Exists",
          description: "A root user is already registered for this company.",
        });
        setFormDisabled(true);
        return;
      }

      setEmail(company.email);
   
      form.setFieldsValue({ email: company.email });
      setFormDisabled(false);
    } catch (err: any) {
      notification({
        type: "error",
        message: "Company not found",
        description: err?.message || "Could not validate company ID.",
      });
      setFormDisabled(true);
    }
  };

  return (
    <Wrapper>
      <StyledCard title="Create an Account">
        <RegisterForm
          onSubmit={handleFinish}
          onCompanyIdValidate={handleCompanyIdValidation}
          loading={loading}
          error={error}
          formDisabled={formDisabled}
          email={email}
          form={form}
        />
        <FooterText>
          Already have an account? <LoginLink href="/auth/login">Login</LoginLink>
        </FooterText>
      </StyledCard>
    </Wrapper>
  );
}
