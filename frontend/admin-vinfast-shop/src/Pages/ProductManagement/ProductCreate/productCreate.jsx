import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  InputNumber,
  Button,
  Row,
  Col,
  message,
  Breadcrumb,
  TreeSelect,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
import { getCategories } from "../../../Services/categoryService";
import { createProduct } from "../../../Services/productService";
const { TreeNode } = TreeSelect;

const CreateProduct = () => {
  const [categories, setCategories] = useState([]);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        const treeData = buildCategoryTree(response.data);
        setCategories(treeData);
      } catch (error) {
        message.error("Failed to fetch categories!");
      }
    };
    fetchCategories();
  }, []);

  const buildCategoryTree = (flatCategories) => {
    const map = {};
    const tree = [];

    flatCategories.forEach((category) => {
      if (!category.id) return;
      map[category.id] = { ...category, children: [] };
    });

    flatCategories.forEach((category) => {
      if (category.parentCategory && category.parentCategory.id) {
        map[category.parentCategory.id]?.children.push(map[category.id]);
      } else {
        tree.push(map[category.id]);
      }
    });

    return tree;
  };

  const onFinish = async (values) => {
    try {
      await createProduct(values);
      message.success("Sản phẩm được tạo thành công !");
      navigate("/products");
    } catch (error) {
      message.error("Có lỗi khi tạo sản phẩm !");
    }
  };

  const renderCategoryOptions = (categories, level = 0) => {
    return categories.map((category) => {
      if (!category.id) {
        return null;
      }

      return (
        <TreeNode
          key={category.id}
          value={category.id}
          title={"".repeat(level) + category.cateName}
        >
          {category.children &&
            category.children.length > 0 &&
            renderCategoryOptions(category.children, level + 1)}
        </TreeNode>
      );
    });
  };

  const breadcrumbItems = [
    { title: <Link to="/">Trang chủ</Link> },
    { title: <Link to="/products">Danh sách sản phẩm</Link> },
    { title: "Thêm sản phẩm" },
  ];

  return (
    <>
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />
      <div style={{ maxWidth: "800px", margin: "20px auto" }}>
        <h2 style={{ textAlign: "center" }}>Thêm Sản Phẩm</h2>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            inStock: 0,
          }}
        >
          <Row gutter={16}>
            {/* Product Name */}
            <Col span={12}>
              <Form.Item
                name="productName"
                label="Tên Sản Phẩm"
                rules={[{ required: true, message: "Hãy nhập tên sản phẩm !" }]}
              >
                <Input placeholder="Nhập tên sản phẩm" />
              </Form.Item>
            </Col>

            {/* Product Price */}
            <Col span={12}>
              <Form.Item
                name="productPrice"
                label="Giá Bán"
                rules={[{ required: true, message: "Hãy nhập giá bán !" }]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  placeholder="Nhập giá bán"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            {/* Product Description */}
            <Col span={12}>
              <Form.Item name="productDescription" label="Mô Tả">
                <Input.TextArea
                  placeholder="Nhập mô tả sản phẩm"
                  autoSize={{ minRows: 2, maxRows: 4 }}
                />
              </Form.Item>
            </Col>

            {/* Product Image */}
            <Col span={12}>
              <Form.Item
                name="productImage"
                label="URL Ảnh Sản Phẩm"
                rules={[{ required: true, message: "Nhập link ảnh sản phẩm" }]}
              >
                <Input placeholder="Hãy nhập URL ảnh sản phẩm !" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            {/* In Stock */}
            <Col span={12}>
              <Form.Item
                name="inStock"
                label="Số lượng"
                rules={[
                  { required: true, message: "Hãy nhập số lượng nhập kho !" },
                ]}
              >
                <InputNumber style={{ width: "100%" }} min={0} />
              </Form.Item>
            </Col>

            {/* Category */}
            <Col span={12}>
              <Form.Item
                name="cateID"
                label="Danh mục"
                rules={[{ required: true, message: "Hãy chọn danh mục" }]}
              >
                <TreeSelect
                  placeholder="Chọn danh mục"
                  allowClear
                  treeDefaultExpandAll
                >
                  {renderCategoryOptions(categories)}
                </TreeSelect>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
              Thêm Sản Phẩm
            </Button>
          </Form.Item>
        </Form>
      </div>
    </>
  );
};

export default CreateProduct;
