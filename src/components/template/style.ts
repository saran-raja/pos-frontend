import Layout, { Content, Header } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import { styled } from "styled-components";

export const StyledLayout = styled(Layout)`
  min-height: 100vh;
`;

export const StyledSider = styled(Sider)`
  background-color: #001529 !important;

  .ant-layout-sider-trigger {
    background-color: #001529;
  }

  .logo {
    height: 64px;
    margin: 16px;
    color: #fff;
    font-size: 18px;
    text-align: center;
    font-weight: bold;
    line-height: 64px; 

  }
`;

export const StyledHeader = styled(Header)`
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
`;


export const StyledContent = styled(Content)`
  /* margin: 16px; */
  padding: 0px;
  background: #f5f7fa;
    min-height: calc(100vh - 64px);
  transition: padding 0.3s ease;

  /* border-radius: 8px;  */
  /* /* min-height: calc(100vh - 112px);  */
  /* min-height: 100px; */

/* 
    margin: 2px;
  padding: 1px;
  background: #f5f7fa;
  min-height: 100px; */
`;
