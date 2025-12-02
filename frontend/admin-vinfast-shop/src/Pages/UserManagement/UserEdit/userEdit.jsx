import React, { useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  Radio,
  Typography,
  Card,
  Col,
  Row,
  Breadcrumb,
} from "antd";
import { getUserById, updateUser } from "../../../Services/userService";
import { useParams, Link } from "react-router-dom";
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;
const { Title } = Typography;

const UserEdit = () => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await getUserById(id);
        const formattedData = {
          ...userData,
          password: "",
          isAdmin: userData.isAdmin ? "true" : "false",
        };
        form.setFieldsValue(formattedData);
      } catch (error) {
        console.error("Failed to load user data:", error);
      }
    };
    loadUserData();
  }, [id, form]);

  const onFinish = async (values) => {
    const response = await updateUser(id, values);
    if (response.success) {
      Swal.fire({
        title: 'Thành công!',
        text: response.message,
        icon: 'success',
        confirmButtonText: 'OK'
      });
    } else {
      Swal.fire({
        title: 'Thất Bại !',
        text: response.message,
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
    navigate('/users');
  };

  // Breadcrumb
  const breadcrumbItems = [
    {
      title: <Link to="/">Trang chủ</Link>,
    },
    {
      title: <Link to="/users">Quản Lý Tài Khoản</Link>,
    },
    {
      title: "Chỉnh Sửa Tài Khoản",
    },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />
      <Card
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "20px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          borderRadius: "8px",
        }}
      >
        <Title level={3} style={{ textAlign: "center", marginBottom: "20px" }}>
          Sửa Tài Khoản
        </Title>

        <Form
          form={form}
          name="editUser"
          onFinish={onFinish}
          layout="horizontal"
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Vui lòng nhập email!" },
                  { type: "email", message: "Email không hợp lệ!" },
                ]}
              >
                <Input placeholder="Nhập email của bạn" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Tên tài khoản"
                name="username"
                rules={[
                  { required: true, message: "Vui lòng nhập tên tài khoản!" },
                ]}
              >
                <Input placeholder="Nhập tên tài khoản" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
              >
                <Input.Password placeholder="Nhập mật khẩu" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Vai trò"
                name="isAdmin"
                rules={[{ required: true, message: "Vui lòng chọn vai trò!" }]}
              >
                <Select placeholder="Chọn vai trò">
                  <Option value="true">Quản trị viên</Option>
                  <Option value="false">Người dùng</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Trạng thái"
                name="status"
                rules={[
                  { required: true, message: "Vui lòng chọn trạng thái!" },
                ]}
              >
                <Radio.Group>
                  <Radio value="ACTIVE">Hoạt động</Radio>
                  <Radio value="INACTIVE">Ngừng hoạt động</Radio>
                </Radio.Group>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item wrapperCol={{ span: 24 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{ width: "100%" }}
                >
                  Cập Nhật Tài Khoản
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </>
  );
};

export default UserEdit;
