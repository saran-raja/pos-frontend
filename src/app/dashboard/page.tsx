"use client";

import { useEffect, useState } from "react";
import {
  Card,
  Col,
  List,
  Row,
  Statistic,
  Tag,
  Typography,
  Drawer,
  Space,
} from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/state";
import MainLayout from "@/components/template/MainLayout";
import {
  getAllProductByCompanyApi,
  lowStockProductsApi,
} from "@/state/Products/api";
import { fetchInventoryByCompanyApi } from "@/state/Inventory/api";
import { decodeJwtToken } from "../utils/jwtUtils";
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarCircleOutlined,
  ShopOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
const { Title, Text } = Typography;

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();

  const { allProducts = [], loading: productLoading } = useSelector(
    (state: RootState) => state.product
  );
  const { data: inventory = [], loading: inventoryLoading } = useSelector(
    (state: RootState) => state.inventory
  );
  const { lowStockProducts = [], lowStockLoading } = useSelector(
    (state: RootState) => state.product
  );

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;
    if (tenantId) {
      dispatch(getAllProductByCompanyApi({ pathParam: { tenantId } }));
      dispatch(fetchInventoryByCompanyApi({ pathParam: { tenantId } }));
      dispatch(lowStockProductsApi({ pathParam: { tenantId } }));
    }
  }, [dispatch]);

  const totalProducts = allProducts.length;
  const outOfStock = inventory.filter(
    (item: any) => item.quantityInStock === 0
  ).length;
 

  const salesTrendData = [
    { name: "Mon", sales: 20 },
    { name: "Tue", sales: 10 },
    { name: "Wed", sales: 60 },
    { name: "Thu", sales: 60 },
    { name: "Fri", sales: 20 },
    { name: "Sat", sales: 40 },
    { name: "Sun", sales: 50 },
  ];

  const openProductDrawer = (product: any) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  return (
    <MainLayout title="POS Dashboard" contentStyle={{ margin: "20px" }}>
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card loading={false} variant="borderless" hoverable>
            <Statistic
              title="Orders Today"
              value={128}
              prefix={<ShoppingCartOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Revenue Today"
              prefix={<DollarCircleOutlined />}
              value={12500}
              valueStyle={{ color: "#3f8600" }}
              suffix="₹"
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card loading={productLoading} variant="borderless" hoverable>
            <Statistic
              title="Total Products"
              value={totalProducts}
              prefix={<ShopOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card loading={inventoryLoading} variant="borderless" hoverable>
            <Statistic
              title="Out Of Stock"
              value={outOfStock}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: "#ff4d4f" }}
            />
          </Card>
        </Col>
      </Row>
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={14}>
          <Card
            title={<Title level={5}>Weekly Sales</Title>}
            variant="borderless"
            hoverable
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#1677ff"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col span={10}>
          <Card
            title={<Title level={5}>Low Stock Products</Title>}
             variant="borderless"
            hoverable
          >
            <List
              bordered
              loading={lowStockLoading}
              dataSource={lowStockProducts}
              renderItem={(item) => (
                <List.Item
                  onClick={() => openProductDrawer(item)}
                  style={{ cursor: "pointer" }}
                >
                  <Space>
                    <Text>{item.name}</Text>
                    <Tag color="orange">
                      {item.inventory.quantityInStock} left
                    </Tag>
                  </Space>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </MainLayout>
  );
}
