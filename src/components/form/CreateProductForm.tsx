import {
  Input,
  InputNumber,
  Select,
  Button,
  Space,
  Switch,
  Col,
  Row,
  Form as AntForm,
} from "antd";
import { useForm, Controller } from "react-hook-form";
import { FormValues } from "./types";

export default function CreateProductForm({
  categories,
  suppliers = [],
  onSubmit,
  onCreateCategory,
}: any) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      isActive: true,
    },
  });

  return (
    <AntForm layout="vertical" onFinish={handleSubmit(onSubmit)}>
      <Controller
        name="isActive"
        control={control}
        render={({ field }) => (
          <AntForm.Item label="Active">
            <Switch {...field} checked={field.value} />
          </AntForm.Item>
        )}
      />

      <Controller
        name="name"
        control={control}
        rules={{ required: "Product name is required" }}
        render={({ field }) => (
          <AntForm.Item
            label="Product Name"
            validateStatus={errors.name ? "error" : ""}
            help={errors.name?.message}
          >
            <Input {...field} placeholder="e.g. Dairy Milk" />
          </AntForm.Item>
        )}
      />
      <AntForm.Item label="Product Category" required>
        <Space.Compact style={{ width: "100%" }}>
          <Controller
            name="guuid"
            control={control}
            rules={{ required: "Please select a category" }}
            render={({ field }) => (
              <Select
                {...field}
                placeholder="Select a category"
                options={categories.map((c: any) => ({
                  value: c.guuid,
                  label: c.categoryName,
                }))}
              />
            )}
          />
          <Button type="dashed" onClick={onCreateCategory}>
            + Create
          </Button>
        </Space.Compact>
      </AntForm.Item>
      <Row gutter={16}>
        <Col span={12}>
          <Controller
            name="brand"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="Brand">
                <Input {...field} placeholder="e.g. Cadbury" />
              </AntForm.Item>
            )}
          />
        </Col>
        <Col span={12}>
          <Controller
            name="hsnCode"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="HSN Code">
                <Input {...field} placeholder="e.g. 1806" />
              </AntForm.Item>
            )}
          />
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Controller
            name="price"
            control={control}
            rules={{ required: "Price is required" }}
            render={({ field }) => (
              <AntForm.Item
                label="Price"
                validateStatus={errors.price ? "error" : ""}
                help={errors.price?.message}
              >
                <InputNumber
                  {...field}
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="e.g. 25.00"
                />
              </AntForm.Item>
            )}
          />
        </Col>
        <Col span={12}>
          <Controller
            name="mrp"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="MRP">
                <InputNumber
                  {...field}
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="e.g. 30.00"
                />
              </AntForm.Item>
            )}
          />
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Controller
            name="minStock"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="Minimum Stock">
                <InputNumber
                  {...field}
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="e.g. 5"
                />
              </AntForm.Item>
            )}
          />
        </Col>
        <Col span={12}>
          <Controller
            name="discount"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="Discount (%)">
                <InputNumber
                  {...field}
                  min={0}
                  max={100}
                  style={{ width: "100%" }}
                  placeholder="e.g. 10"
                />
              </AntForm.Item>
            )}
          />
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <Controller
            name="weight"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="Weight">
                <InputNumber
                  {...field}
                  min={0}
                  style={{ width: "70%" }}
                  placeholder="e.g 2.5"
                />
              </AntForm.Item>
            )}
          />
        </Col>

        <Col span={12}>
          <Controller
            name="dimensions"
            control={control}
            render={({ field }) => (
              <AntForm.Item label="Dimensions (L x W x H)">
                <Input {...field} placeholder="e.g 10x5x2" />
              </AntForm.Item>
            )}
          />
        </Col>
      </Row>
      <Row gutter={16}>
        <Col span={12}>
          <AntForm.Item label="Volume">
            <Space.Compact block>
              {" "}
              <Controller
                name="volumeAmount"
                control={control}
                rules={{ required: "Enter Volume Amount" }}
                render={({ field }) => (
                  <InputNumber
                    {...field}
                    min={0}
                    style={{ width: "70%" }}
                    placeholder="e.g. 500"
                  />
                )}
              />
              <Controller
                name="volumeUnit"
                control={control}
                rules={{ required: "Select Volume Unit" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    style={{ width: "30%" }}
                    placeholder="Unit"
                    options={[
                      { value: "kg", label: "kg" },
                      { value: "g", label: "g" },
                      { value: "mg", label: "mg" },
                      { value: "litre", label: "litre" },
                      { value: "ml", label: "ml" },
                      { value: "box", label: "box" },
                    ]}
                  />
                )}
              />
            </Space.Compact>{" "}
          </AntForm.Item>
        </Col>
      </Row>
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <AntForm.Item label="Description">
            <Input.TextArea {...field} rows={3} />
          </AntForm.Item>
        )}
      />
      <AntForm.Item style={{ marginTop: 24 }}>
        <Button type="primary" htmlType="submit" block>
          Create Product
        </Button>
      </AntForm.Item>
    </AntForm>
  );
}
