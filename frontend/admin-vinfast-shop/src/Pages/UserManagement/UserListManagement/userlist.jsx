import React, { useEffect, useState } from "react";
import { Table, Button, Breadcrumb, Row, Col, Tooltip, Badge } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { PlusCircleOutlined } from "@ant-design/icons";
import { getUsers, deleteUser } from "../../../Services/userService";
import Swal from "sweetalert2";

import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userList = await getUsers();
        setUsers(userList);
      } catch (err) {
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleEdit = (id) => {
    console.log("Edit user with ID:", id);
    navigation(`/users/edit/${id}`);
  };

  const handleAddUser = () => {
    navigation("/users/add");
  };

  const handleDeleteUser = (id) => {
    Swal.fire({
      title: "Bạn chắc chắn chứ ?",
      text: "Tài khoản bị xóa sẽ không thể hoàn tác !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Vẫn Xóa",
      cancelButtonText: "Hủy ",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setLoading(true);
          await deleteUser(id);
          Swal.fire({
            title: "Đã Xóa Thành Công !",
            text: "Tài khoản đã được xóa.",
            icon: "success",
          });
          const userList = await getUsers();
          setUsers(userList);
        } catch (error) {
          Swal.fire({
            title: "Lỗi!",
            text: "Không thể xóa tài khoản. Vui lòng thử lại sau.",
            icon: "error",
          });
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Tài khoản",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Vai Trò",
      dataIndex: "isAdmin",
      key: "isAdmin",
      render: (isAdmin) => (isAdmin ? "Quản Trị Viên" : "Người Dùng"),
    },
    {
      title: "Trạng Thái",
      dataIndex: "status",
      key: "status",
      render: (status) =>
        status.toLowerCase() === "active" ? (
          <Badge status="success" text="Hoạt Động" />
        ) : (
          <Badge status="error" text="Ngừng Hoạt Động" />
        ),
    },
    {
      key: "actions",
      render: (record) => (
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
        >
          <Tooltip title="Chỉnh Sửa">
            <Button
              icon={<EditOutlined />}
              shape="circle"
              onClick={() => handleEdit(record.id)}
            />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button
              icon={<DeleteOutlined />}
              shape="circle"
              danger
              onClick={() => handleDeleteUser(record.id)}
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  // Breadcrumb
  const breadcrumbItems = [
    {
      title: <Link to="/">Trang chủ</Link>,
    },
    {
      title: "Quản Lý Tài Khoản",
    },
  ];

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      {/* Breadcrumb */}
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />

      {/* Button thêm tài khoản */}
      <Row gutter={16} style={{ marginBottom: "20px" }}>
        <Col xs={24} sm={24} md={16}></Col>
        <Col xs={24} sm={24} md={8} style={{ textAlign: "right" }}>
          <Button
            type="primary"
            style={{ marginRight: "10px" }}
            onClick={handleAddUser}
          >
            <PlusCircleOutlined /> Thêm Tài Khoản
          </Button>
        </Col>
      </Row>

      <Table
        rowKey="id"
        dataSource={Array.isArray(users) ? users : []}
        columns={columns}
        pagination={{ pageSize: 5 }}
      />
    </>
  );
};

export default UserList;
