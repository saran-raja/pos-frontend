"use client";

import { Button, Form, InputNumber, Select } from "antd";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/state";
import { notification } from "@/components/ui-components/notification";
import { decodeJwtToken } from "@/app/utils/jwtUtils";
import { getAllProductByCompanyApi } from "@/state/Products/api";
import { addInventoryStockForProduct } from "@/state/InventoryTransaction/api";

export default function InventoryLogForm({
  onSuccess,
  productId,
}: {
  onSuccess?: () => void;
  productId?: string;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const [products, setProducts] = useState([]);
  const { suppliers } = useSelector((state: RootState) => state.supplier);

  const [form] = Form.useForm();

  const fetchProducts = async () => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;
    // useEffect(() => {
    //   if (productId) {
    //     form.setFieldsValue({ productId });
    //   }
    // }, [productId, form]);
    if (tenantId) {
      try {
        const response = await dispatch(
          getAllProductByCompanyApi({ pathParam: { tenantId } })
        ).unwrap();
        setProducts(response.body);
      } catch (error) {
        notification({
          type: "error",
          message: "Failed to fetch products",
        });
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onFinish = async (values: any) => {
    const token = localStorage.getItem("auth_token");
    const decoded = token ? decodeJwtToken(token) : null;
    const tenantId = decoded?.tenantId;
    const employeeId = decoded?.userId;

    try {
      await dispatch(
        addInventoryStockForProduct({
          pathParam: { tenantId },
          bodyParam: {
            productId: values.productId,
            quantity: values.quantity,
            employeeId,
            supplierId: values.supplierId,
          },
        })
      ).unwrap();

      notification({
        type: "success",
        message: "Inventory log created successfully",
      });

      form.resetFields();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      notification({
        type: "error",
        message: "Failed to create inventory log",
        description: err?.message || "An error occurred",
      });
    }
  };

  return (
    <Form layout="vertical" onFinish={onFinish} form={form}>
      <Form.Item
        label="Select Product"
        name="productId"
        rules={[{ required: true, message: "Please select a product" }]}
      >
        <Select
          placeholder="Select a product"
          showSearch
          optionFilterProp="children"
          filterOption={(input, option) =>
            String(option?.children).toLowerCase().includes(input.toLowerCase())
          }
        >
          {products.map((product: any) => (
            <Select.Option key={product.productId} value={product.productId}>
              {product.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        label="Select Supplier"
        name="supplierId"
        rules={[{ required: true, message: "Please select a supplier" }]}
      >
        <Select
          placeholder="Select a supplier"
          showSearch
          optionLabelProp="label"
          filterOption={(input, option) =>
            (option?.label as string)
              ?.toLowerCase()
              .includes(input.toLowerCase())
          }
          options={suppliers.map((supplier) => ({
            label: supplier.name,
            value: supplier.supplierId,
          }))}
          style={{ width: "100%" }}
        />
      </Form.Item>

      <Form.Item
        label="Quantity"
        name="quantity"
        rules={[{ required: true, message: "Please enter quantity" }]}
      >
        <InputNumber min={1} style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Add Inventory Stock
        </Button>
      </Form.Item>
    </Form>
  );
}
