"use client";

import { useEffect, useState } from "react";
import { Drawer, Layout, Menu, message } from "antd";
import {
  HomeOutlined,
  PlusCircleOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import MainLayout from "@/components/template/MainLayout";
import CreateCompanyRequestForm from "@/components/form/CreateCompanyRequestForm";
import CreateRoleForm from "@/components/form/CreateRoleForm";
import CompanyTable from "@/components/admin/CompanyTable";
import RoleTable from "@/components/admin/Role";
import { decodeJwtToken } from "../utils/jwtUtils";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/state";
import {
  createNewRoleApi,
  fetchAllRoleByCompanyApi,
  getAllCompanyApi,
} from "@/state/Admin/api";
import AddUser from "@/components/admin/AddUser";

const { Sider, Content } = Layout;

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { companies, roles, loading } = useSelector(
    (state: RootState) => state.admin
  );

  const [selectedTab, setSelectedTab] = useState("addRoles");
  const [showCompanyDrawer, setShowCompanyDrawer] = useState(false);
  const [showRoleDrawer, setShowRoleDrawer] = useState(false);
  const [creatingRole, setCreatingRole] = useState(false);
  const [isRootAdmin, setIsRootAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;

    if (decoded?.role === "ROLE_ROOT_ADMIN") {
      setIsRootAdmin(true);
    }

    if (selectedTab === "createCompany") {
      dispatch(getAllCompanyApi());
    }

    if (selectedTab === "addUsers" || selectedTab === "addRoles") {
      const tenantId = decoded?.tenantId;
      if (!tenantId) {
        message.error("Tenant ID not found.");
        return;
      }
      dispatch(fetchAllRoleByCompanyApi({ pathParam: { tenantId } }));
    }
  }, [dispatch, selectedTab]);

  const handleCreateCompanySuccess = async () => {
    message.success("Company created successfully!");
    setShowCompanyDrawer(false);
    await dispatch(getAllCompanyApi());
  };

  const handleCreateRole = async (values: any) => {
    setCreatingRole(true);
    try {
      const token = localStorage.getItem("auth_token");
      const decoded = token ? decodeJwtToken(token) : null;
      const tenantId = decoded?.tenantId;

      if (!tenantId) return message.error("Tenant not found.");

      await dispatch(
        createNewRoleApi({
          pathParam: { tenantId },
          bodyParam: values,
        })
      ).unwrap();

      message.success("Role created successfully!");
      setShowRoleDrawer(false);
      await dispatch(fetchAllRoleByCompanyApi({ pathParam: { tenantId } }));
    } catch (err: any) {
      message.error(err?.message ?? "Failed to create role.");
    } finally {
      setCreatingRole(false);
    }
  };

  const getMenuItems = () => {
    const items = [
      {
        key: "dashboard",
        icon: <HomeOutlined />,
        label: "Home",
        onClick: () => setSelectedTab("dashboard"),
      },
    ];

    if (isRootAdmin) {
      items.push({
        key: "createCompany",
        icon: <PlusCircleOutlined />,
        label: "Create Company",
        onClick: () => setSelectedTab("createCompany"),
      });
    }

    items.push(
      {
        key: "addRoles",
        icon: <UserAddOutlined />,
        label: "Manage Roles",
        onClick: () => setSelectedTab("addRoles"),
      },
      {
        key: "addUsers",
        icon: <UserAddOutlined />,
        label: "Add User",
        onClick: () => setSelectedTab("addUsers"),
      }
    );

    return items;
  };

  return (
    <MainLayout title="Admin Page">
      <Layout style={{ minHeight: "calc(100vh - 64px)" }}>
        <Sider width={200} className="site-layout-background">
          <Menu
            mode="inline"
            selectedKeys={[selectedTab]}
            style={{ height: "100%" }}
            items={getMenuItems()}
          />
        </Sider>
        <Layout style={{ padding: 24 }}>
          <Content>
            {selectedTab === "createCompany" && (
              <CompanyTable
                onCreateClick={() => setShowCompanyDrawer(true)}
                companies={companies}
                loading={loading}
              />
            )}
            {selectedTab === "addRoles" && (
              <RoleTable
                roles={roles}
                loading={loading}
                onAddRoleClick={() => setShowRoleDrawer(true)}
              />
            )}
            {selectedTab === "addUsers" && <AddUser />}
          </Content>
        </Layout>
      </Layout>

      <Drawer
        title="Create Company"
        width={500}
        onClose={() => setShowCompanyDrawer(false)}
        open={showCompanyDrawer}
        destroyOnClose
      >
        <CreateCompanyRequestForm onSuccess={handleCreateCompanySuccess} />
      </Drawer>

      <Drawer
        title="Create Role"
        width={500}
        onClose={() => setShowRoleDrawer(false)}
        open={showRoleDrawer}
        destroyOnClose
      >
        <CreateRoleForm onSubmit={handleCreateRole} loading={creatingRole} />
      </Drawer>
    </MainLayout>
  );
}
