import styled from "styled-components";
import { Card } from "antd";
import Link from "next/link";

export const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #e6f0ff, #ffffff);
  padding: 1rem;
`;

export const StyledCard = styled(Card)`
  width: 100%;
  max-width: 420px;
  padding: 2rem 1rem;
  border-radius: 16px;
  background: #fdfdfd;
  border: 1px solid #dbeafe;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);

  .ant-card-head {
    text-align: center;
    font-size: 1.7rem;
    font-weight: 600;
    color: #3b82f6;
    border-bottom: 1px solid #f0f0f0;
    background: transparent;
  }

  .ant-card-body {
    padding: 1.5rem 1rem;
  }
`;

export const FooterText = styled.div`
  text-align: center;
  margin-top: 1rem;
  font-size: 0.95rem;
  color: #666;
`;

export const RegisterLink = styled(Link)`
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;
