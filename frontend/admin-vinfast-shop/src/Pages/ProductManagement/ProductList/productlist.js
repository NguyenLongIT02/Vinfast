import React, { useState, useEffect } from "react";
import {
  Table,
  Input,
  Button,
  Breadcrumb,
  Tooltip,
  Select,
  Row,
  Col,
  Badge,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import {
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import "./productlist.css";
import { getProducts, deleteProduct } from "../../../Services/productService";
import Swal from "sweetalert2";

const ProductsList = () => {
  const [searchText, setSearchText] = useState("");
  const [originalData, setOriginalData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const handleAdd = () => {
    navigate("/products/add");
  };

  const handleEdit = (id) => {
    navigate(`/products/edit/${id}`);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProducts();
      setOriginalData(data);
      setFilteredData(data);
    };
    fetchProduct();
  }, []);

  const onSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);
    filterData(value, selectedCategory);
  };

  const onCategoryChange = (value) => {
    setSelectedCategory(value);
    filterData(searchText, value);
  };

  const filterData = (search, category) => {
    let filtered = originalData.filter(
      (product) =>
        product.productName.toLowerCase().includes(search) ||
        product.productPrice.toString().includes(search) ||
        product.inStock.toString().includes(search)
    );

    if (category !== "all") {
      filtered = filtered.filter(
        (product) => product.category?.cateName === category
      );
    }

    setFilteredData(filtered);
  };

  const handleDeleteProduct = (id) => {
    Swal.fire({
      title: "Bạn chắc chắn chứ ?",
      text: "Sản phẩm bị xóa sẽ không thể hoàn tác !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Vẫn Xóa",
      cancelButtonText: "Hủy ",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteProduct(id);
          Swal.fire({
            title: "Đã Xóa Thành Công !",
            text: "Sản phẩm đã được xóa.",
            icon: "success",
          });
          const productList = await getProducts();
          setFilteredData(productList);
        } catch (error) {
          Swal.fire({
            title: "Lỗi!",
            text: "Không thể xóa tài khoản. Vui lòng thử lại sau.",
            icon: "error",
          });
        }
      }
    });
  };

  const breadcrumbItems = [
    { title: <Link to="/">Trang chủ</Link> },
    { title: "Danh sách sản phẩm" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", key: "id", sorter: (a, b) => a.id - b.id },
    {
      title: "Tên Sản Phẩm",
      dataIndex: "productName",
      key: "name",
      sorter: (a, b) => a.productName.localeCompare(b.productName),
    },
    {
      title: "Danh Mục",
      dataIndex: "category",
      key: "category",
      render: (category) =>
        category ? category.cateName : "Không có danh mục",
      sorter: (a, b) =>
        (a.category?.cateName || "").localeCompare(b.category?.cateName || ""),
    },
    {
      title: "Giá Bán",
      dataIndex: "productPrice",
      key: "price",
      sorter: (a, b) => a.productPrice - b.productPrice,
      render: (price) => {
        return new Intl.NumberFormat('vi-VN').format(price);
      }
    },
    {
      title: "Tồn Kho",
      dataIndex: "inStock",
      key: "quantity",
      sorter: (a, b) => a.inStock - b.inStock,
    },
    {
      title: "Trạng Thái",
      dataIndex: "inStock",
      key: "quantity",
      render: (inStock) =>
        inStock > 0 ? (
          <Badge status="success" text="Còn hàng" />
        ) : (
          <Badge status="error" text="Hết hàng" />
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
              onClick={() => handleDeleteProduct(record.id)}
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />

      <Row gutter={16} style={{ marginBottom: "20px" }}>
        <Col xs={24} sm={24} md={16}>
          <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
            <Input
              placeholder="Tìm Kiếm Sản Phẩm"
              value={searchText}
              onChange={onSearch}
              style={{ width: "40%", padding: "8.8px 16px" }}
              suffix={<SearchOutlined />}
            />
            <Select
              placeholder="Danh Mục"
              style={{ width: "40%" }}
              onChange={onCategoryChange}
              value={selectedCategory}
            >
              <Select.Option value="all">ALL</Select.Option>
              <Select.Option value="Ô tô">Ô tô</Select.Option>
              <Select.Option value="Xe máy điện">Xe máy điện</Select.Option>
              <Select.Option value="Động cơ điện">Động cơ điện</Select.Option>
              <Select.Option value="Động cơ xăng">Động cơ xăng</Select.Option>
              <Select.Option value="Cao cấp">Cao cấp</Select.Option>
              <Select.Option value="Trung cấp">Trung cấp</Select.Option>
              <Select.Option value="Phổ thông">Phổ thông</Select.Option>
            </Select>
          </div>
        </Col>

        <Col xs={24} sm={24} md={8} style={{ textAlign: "right" }}>
          <Button
            type="primary"
            style={{ marginRight: "10px" }}
            onClick={handleAdd}
          >
            <PlusCircleOutlined /> Thêm Sản Phẩm
          </Button>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
};

export default ProductsList;
