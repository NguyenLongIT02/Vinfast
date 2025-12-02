import React, { useEffect, useState } from "react";
import { Table, Button, Tooltip, Card } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { getAllOrder } from "../../Services/cartService";
import Swal from "sweetalert2";
import { deleteCartItem } from "../../Services/cartService";

const CRM = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderList = await getAllOrder();
        setData(orderList);
      } catch (err) {
        console.log("Failed to fetch order list");
      }
    };
    fetchOrder();
  }, []);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Bạn chắc chắn chứ ?",
      text: "Thông tin bị xóa sẽ không thể hoàn tác !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Vẫn Xóa",
      cancelButtonText: "Hủy ",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCartItem(id);
          Swal.fire({
            title: "Đã Xóa Thành Công !",
            text: "Tài khoản đã được xóa.",
            icon: "success",
          });
          const orderList = await getAllOrder();
          setData(orderList);
        } catch (error) {
          Swal.fire({
            title: "Lỗi!",
            text: "Không thể xóa tài khoản. Vui lòng thử lại sau.",
            icon: "error",
          });
        } finally {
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
      title: "Khách Hàng",
      dataIndex: "cart",
      key: "cart",
      render: (cart) => (cart ? cart.user.username : ""),
    },
    {
      title: "Email",
      dataIndex: "cart",
      key: "cart",
      render: (cart) => (cart ? cart.user.email : ""),
    },
    {
      title: "Sản Phẩm",
      dataIndex: "product",
      key: "product",
      render: (product) => (product ? product.productName : ""),
    },
    {
      title: "Số Lượng",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Đơn Giá",
      dataIndex: "product",
      key: "product",
      render: (product, cart) =>
        new Intl.NumberFormat("vi-VN", {
          currency: "VND",
        }).format(product.productPrice * cart.quantity),
    },
    {
      key: "actions",
      render: (record) => (
        <Tooltip title="Xóa">
          <Button
            icon={<DeleteOutlined />}
            shape="circle"
            danger
            size="small"
            onClick={() => handleDelete(record.id)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <Card title="Giao Dịch Gần Đây" bordered style={{ margin: "20px" }}>
      <Table
        columns={columns}
        dataSource={data.map((item) => ({ ...item, key: item.id }))}
        pagination={{
          pageSize: 5,
        }}
      />
    </Card>
  );
};

export default CRM;
