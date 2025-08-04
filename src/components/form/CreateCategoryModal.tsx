import { Modal, Form, Input } from "antd";

export default function CreateCategoryModal({ open, onClose, onCreate }: any) {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then(values => {
      onCreate(values);
      form.resetFields();
    });
  };

  return (
    <Modal title="Create New Category" open={open} onOk={handleSubmit} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item label="Category Name" name="category_name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}
