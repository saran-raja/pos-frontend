import styled from "styled-components";

export const StyledTableWrapper = styled.div`
  .ant-table-container,
  .ant-table-body,
  .ant-table-content {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .ant-table-container::-webkit-scrollbar,
  .ant-table-body::-webkit-scrollbar,
  .ant-table-content::-webkit-scrollbar {
    display: none; 
  }

  .ant-table-thead > tr > th {
    text-align: center !important;
    vertical-align: middle;
  }

  .ant-table-tbody > tr > td {
    text-align: center !important;
  }
`;
