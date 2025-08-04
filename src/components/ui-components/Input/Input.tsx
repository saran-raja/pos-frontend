'use client';

import { Input as AntdInput } from 'antd';
import type { InputProps } from 'antd';
import styled from 'styled-components';

const StyledInput = styled(AntdInput)`
  border-radius: 6px;
  padding: 6px 12px;
  border: 1px solid #d9d9d9;
  font-size: 14px;

  &:focus,
  &:hover {
    border-color: #1677ff !important;
    box-shadow: 0 0 0 2px rgba(22, 119, 255, 0.2);
  }
`;

 const AntInput = (props: InputProps) => <StyledInput {...props} />;
AntInput.Password = AntdInput.Password; 

export default AntInput;
