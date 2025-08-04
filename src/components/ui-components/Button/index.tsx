'use client';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';
import { ReactNode } from 'react';
import styled from 'styled-components';

const StyledButton = styled(Button)`
  background-color: #28a745;
  color: white;
  border-radius: 8px;
  padding: 0 24px;
  font-weight: bold;
  border: none;

  &:hover {
    background-color: #218838 !important;
    color: #fff !important;
  }
`;

type Props = {
  children: ReactNode;
} & ButtonProps;

export default function AntButton({ children, ...props }: Readonly<Props>) {
  return <StyledButton {...props}>{children}</StyledButton>;
}
