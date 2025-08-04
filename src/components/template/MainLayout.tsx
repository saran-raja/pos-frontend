"use client";

import { Avatar, Layout, Menu, Space, Typography, Skeleton } from "antd";
import {
  AppstoreOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DollarCircleOutlined,
  LogoutOutlined,
  PhoneOutlined,
  SafetyOutlined,
  SwapOutlined,
  TeamOutlined,
  TruckOutlined,
  UsergroupAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { GiCardboardBoxClosed } from "react-icons/gi";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AntButton from "@/components/ui-components/Button";
import {
  StyledLayout,
  StyledSider,
  StyledContent,
  StyledHeader,
} from "./style";
import { decodeJwtToken } from "@/app/utils/jwtUtils";
import { ItemType } from "antd/es/menu/interface";

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
  contentStyle?: React.CSSProperties;
}

export default function MainLayout({
  children,
  title,
  contentStyle,
}: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userInfo, setUserInfo] = useState<{
    name: string;
    email: string;
    companyName: string;
  } | null>(null);

  const router = useRouter();
  const pathname = usePathname() || "/";

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;

    if (decoded?.role === "ROLE_ADMIN" || decoded?.role === "ROLE_ROOT_ADMIN") {
      setIsAdmin(true);
    }

    if (decoded) {
      setUserInfo({
        name: decoded.name || decoded.username || "User",
        email: decoded.email || "",
        companyName: decoded.companyName || "Company",
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    router.replace("/auth/login");
  };

  const handleMenuClick = ({ key }: { key: string }) => {
    router.push(key);
  };

  const menuItems: ItemType[] = [
    ...(isAdmin
      ? [
          {
            key: "/admin-page",
            label: "Admin Page",
            icon: <UserOutlined />,
          },
        ]
      : []),
    { key: "/dashboard", label: "Dashboard", icon: <DashboardOutlined /> },
    { key: "/products", label: "Products", icon: <AppstoreOutlined /> },
    { key: "/inventory", label: "Inventory", icon: <DatabaseOutlined /> },
    { key: "/inventory-logs", label: "Inventory Logs", icon: <SwapOutlined /> },
    { key: "/sales", label: "Sales", icon: <DollarCircleOutlined /> },
    { key: "/orders", label: "Orders", icon: <GiCardboardBoxClosed /> },
    { key: "/suppliers", label: "Suppliers", icon: <TruckOutlined /> },
    { key: "/customer", label: "Customers", icon: <UsergroupAddOutlined /> },
    { key: "/roles", label: "Roles", icon: <SafetyOutlined /> },
    { key: "/employees", label: "Employees", icon: <TeamOutlined /> },
    { key: "/profile", label: "Profile", icon: <UserOutlined /> },
    { key: "/contact-us", label: "Contact Us", icon: <PhoneOutlined /> },
  ];

  return (
    <StyledLayout>
      <StyledSider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div
          className="logo"
          style={{
            height: 64,
            margin: 16,
            color: "#fff",
            fontSize: 18,
            textAlign: "center",
            lineHeight: "32px",
            fontWeight: "bold",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {collapsed ? "Logo" : userInfo?.companyName ?? "Company"}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          onClick={handleMenuClick}
          items={menuItems}
        />
      </StyledSider>

      <Layout>
        <StyledHeader style={{ minHeight: 64 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>

          <Space>
            <AntButton icon={<LogoutOutlined />} onClick={handleLogout}>
              Logout
            </AntButton>
            {userInfo ? (
              <>
                <Avatar
                  style={{ backgroundColor: "#1890ff" }}
                  icon={<UserOutlined />}
                />
                <span style={{ color: "#333", fontWeight: 500 }}>
                  {userInfo.name}
                </span>
              </>
            ) : (
              <>
                <Skeleton.Avatar active size="default" />
                <Skeleton.Input active size="small" style={{ width: 80 }} />
              </>
            )}
          </Space>
        </StyledHeader>

        <StyledContent>
          <div style={contentStyle}>{children}</div>
        </StyledContent>
      </Layout>
    </StyledLayout>
  );
}
