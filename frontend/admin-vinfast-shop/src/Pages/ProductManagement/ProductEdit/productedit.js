import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Card,
  Form,
  Input,
  Tabs,
  message,
  Typography,
  Breadcrumb,
  notification,
  TreeSelect,
} from "antd";
import { SaveOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./productedit.css";
import { getProductById, updateProduct } from "../../../Services/productService";
import { getCategories } from "../../../Services/categoryService";

const { Title, Paragraph } = Typography;
const { TreeNode } = TreeSelect;

const ProductEdit = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [editorHtml, setEditorHtml] = useState("");
  const navigate = useNavigate()


  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await getProductById(id);
        setProduct(response.data);
        setEditorHtml(response.data.productDescription || "");
        form.setFieldsValue({
          productName: response.data.productName,
          productPrice: response.data.productPrice,
          inStock: response.data.inStock,
          productImage: response.data.productImage,
          cateID: response.data.category?.id,
        });
      } catch (error) {
        notification.error({
          message: "Lỗi",
          description: "Có lỗi khi truy vấn dữ liệu!",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, form]);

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

  const handleSave = async () => {
    try {
      const values = await form.validateFields(); 
      const updatedProduct = {
        ...product,
        ...values,
        productDescription: editorHtml,
      };

      await updateProduct(id, updatedProduct);
      notification.success({
        message: "Thành công",
        description: "Cập nhật sản phẩm thành công!",
      });
      navigate("/products");
    } catch (error) {
      notification.error({
        message: "Lỗi",
        description: error.message || "Cập nhật sản phẩm thất bại!",
      });
    }
  };

  const items = [
    {
      label: "Thông Tin Cơ Bản",
      key: "1",
      children: (
        <BasicInfoForm
          form={form}
          product={product}
          loading={loading}
          categories={categories}
        />
      ),
    },
    {
      label: "Mô Tả",
      key: "2",
      children: (
        <Description editorHtml={editorHtml} setEditorHtml={setEditorHtml} />
      ),
    },
  ];

  const breadcrumbItems = [
    {
      title: <Link to="/">Trang chủ</Link>,
    },
    {
      title: <Link to="/products">Danh sách sản phẩm</Link>,
    },
    {
      title: "Chỉnh sửa sản phẩm",
    },
  ];

  if (loading || !product) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />

      <Form layout="vertical" form={form}>
        <div className="page-header">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div className="media" style={{ display: "flex", alignItems: "center" }}>
              <img
                src={
                  product.productImage ||
                  "https://via.placeholder.com/120x90"
                }
                alt="Avatar"
                style={{
                  width: "120px",
                  height: "90px",
                  borderRadius: "10px",
                  marginRight: "15px",
                }}
              />
              <div>
                <Title level={4} style={{ marginBottom: 0 }}>
                  {product.productName}
                </Title>
                <Paragraph className="text-muted" style={{ marginBottom: 0 }}>
                  ID Sản Phẩm: #{product.id}
                </Paragraph>
              </div>
            </div>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSave}
            >
              Lưu
            </Button>
          </div>
          <Tabs defaultActiveKey="1" className="m-t-15" items={items} />
        </div>
      </Form>

      <footer className="footer">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Paragraph className="m-b-0">
            Copyright © 2024 PTPMHDV 13. MAKE BY YEN THAN.
          </Paragraph>
          <span>
            <a href="123" className="text-gray m-r-15">
              Term & Conditions
            </a>
            <a href="123" className="text-gray">
              Privacy & Policy
            </a>
          </span>
        </div>
      </footer>
    </>
  );
};

const BasicInfoForm = ({ loading, categories }) => {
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

  return (
    <Card>
      <Form.Item
        label="Tên Sản Phẩm"
        name="productName"
        rules={[{ required: true, message: "Hãy nhập tên sản phẩm!" }]}
      >
        <Input placeholder="Tên sản phẩm" disabled={loading} />
      </Form.Item>

      <Form.Item
        label="Đơn Giá"
        name="productPrice"
        rules={[{ required: true, message: "Hãy nhập giá sản phẩm!" }]}
      >
        <Input placeholder="Đơn giá" disabled={loading} />
      </Form.Item>

      <Form.Item label="Số lượng" name="inStock">
        <Input placeholder="Số lượng" disabled={loading} />
      </Form.Item>

      <Form.Item label="URL ảnh" name="productImage">
        <Input placeholder="Link ảnh" disabled={loading} />
      </Form.Item>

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
    </Card>
  );
};

const Description = ({ editorHtml, setEditorHtml }) => {
  const handleEditorChange = (html) => {
    setEditorHtml(html);
  };

  return (
    <Card>
      <ReactQuill
        value={editorHtml}
        onChange={handleEditorChange}
        theme="snow"
        placeholder="Hãy mô tả sản phẩm ...."
      />
    </Card>
  );
};

export default ProductEdit;
