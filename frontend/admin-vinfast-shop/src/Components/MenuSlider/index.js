import { Menu } from "antd";
import {
  UserOutlined,
  DashboardOutlined,
  CarOutlined,
  ContainerOutlined
} from "@ant-design/icons";
import { Link } from "react-router-dom";

function MenuSlider({ collapsed }) {
  const items = [
    {
      key: "sub1",
      icon: <DashboardOutlined />,
      label: "Bảng điều khiển",
      children: [
        {
          key: "1",
          label: <Link to={"/"}>Trang chủ</Link>,
        },
        {
          key: "2",
          label: <Link to={"/crm"}>CRM</Link>,
        },
      ],
    },
    {
      key: "sub2",
      icon: <UserOutlined />,
      label: collapsed ? (
        <UserOutlined />
      ) : (
        "Quản Lý Tài Khoản"
      ),
      children: [
        {
          key: "5",
          label:  <Link to={"/users"}>Quản Lý Tài Khoản</Link>,
        },
      ],
    },
    {
      type: "divider",
    },
    {
      key: "sub3",
      icon: <CarOutlined />,
      label: "Quản Lý Sản Phẩm",
      children: [
        {
          key: "9",
          label: <Link to={"/products"}>Quản Lý Sản Phẩm</Link>,
        },
      ],
    },
    {
      key: "sub4",
      icon: <ContainerOutlined />,
      label: "Quản Lý Danh Mục" ,
      children: [
        {
          key: "10",
          label:<Link to={"/categories"}>Quản Lý Danh Mục</Link>,
        },
      ]
    },
  ];

  return (
    <Menu
      style={{
        width: collapsed ? 80 : 280, // Cập nhật width theo trạng thái gập
      }}
      defaultSelectedKeys={["1"]}
      defaultOpenKeys={["sub1"]}
      mode="inline"
      items={items}
    />
  );
}

export default MenuSlider;
