import React, { useState, useEffect, useCallback} from "react";
import { Tree, Button, Modal, Form, Input, message, Breadcrumb } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { getCategories, addCategory, editCategory, deleteCategory } from "../../Services/categoryService";

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [form] = Form.useForm();

  const fetchCategories = useCallback(async () => {
    const response = await getCategories();
    if (response.status === 200) {
      setCategories(formatCategories(response.data));
    } else {
      message.error("Không thể lấy danh mục.");
    }
  }, [setCategories]);
  
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]); 
  const formatCategories = (data) => {
    const categoryMap = {};
    const treeData = [];

    data.forEach((item) => {
      categoryMap[item.id] = { ...item, children: [] };
    });

    data.forEach((item) => {
      if (item.parentCategory) {
        categoryMap[item.parentCategory.id].children.push(categoryMap[item.id]);
      } else {
        treeData.push(categoryMap[item.id]);
      }
    });

    return treeData;
  };

  const handleAddCategory = (isChild) => {
    if (isChild && !selectedNode) {
      message.warning("Vui lòng chọn danh mục cha.");
      return;
    }
    setModalType(isChild ? "add-child" : "add");
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditCategory = () => {
    if (!selectedNode) {
      message.warning("Vui lòng chọn danh mục để sửa.");
      return;
    }
    setModalType("edit");
    form.setFieldsValue({ title: selectedNode.cateName });
    setIsModalVisible(true);
  };

  const handleDeleteCategory = async () => {
    if (!selectedNode) {
      message.warning("Vui lòng chọn danh mục để xóa.");
      return;
    }
    Modal.confirm({
      title: "Xóa danh mục",
      content: `Bạn có chắc chắn muốn xóa danh mục "${selectedNode.cateName}"?`,
      onOk: async () => {
        try {
          await deleteCategory(selectedNode.id);
          message.success("Đã xóa danh mục thành công.");
          setSelectedNode(null);
          fetchCategories();
        } catch {
          message.error("Không thể xóa danh mục.");
        }
      },
    });
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const parentId = modalType === "add-child" ? selectedNode.id : null;

      if (modalType === "add" || modalType === "add-child") {
        await addCategory({ categoryName: values.title, parentId });
        message.success("Danh mục đã được thêm thành công!");
      } else if (modalType === "edit") {
        await editCategory(selectedNode.id, { categoryName: values.title });
        message.success("Danh mục đã được sửa thành công!");
      }

      setIsModalVisible(false);
      fetchCategories();
    } catch (error) {
      message.error("Đã xảy ra lỗi. Vui lòng thử lại.");
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const onSelect = (selectedKeys) => {
    const key = selectedKeys[0];
    const node = findNode(categories, key);
    setSelectedNode(node);
  };

  const findNode = (nodes, key) => {
    for (const node of nodes) {
      if (node.id === key) return node;
      if (node.children) {
        const found = findNode(node.children, key);
        if (found) return found;
      }
    }
    return null;
  };

  const breadcrumbItems = [
    { title: <Link to="/">Trang chủ</Link> },
    { title: "Quản Lý Danh Mục" },
  ];

  return (
    <>
      <Breadcrumb style={{ marginBottom: "20px" }} items={breadcrumbItems} />
      <div style={{ display: "flex", padding: "20px", backgroundColor: "#f5f5f5", borderRadius: "5px" }}>
        <div style={{ flex: 2 }}>
          <h2 style={{ textAlign: "center" }}>Danh Sách Danh Mục</h2>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddCategory(false)} style={{ marginBottom: "10px" }}>
            Thêm Danh Mục
          </Button>
          <Tree
            treeData={categories}
            onSelect={onSelect}
            fieldNames={{ title: "cateName", key: "id" }}
            style={{ backgroundColor: "#fff", borderRadius: "5px", padding: "10px" }}
          />
        </div>
        <div style={{ flex: 1, paddingLeft: "20px" }}>
          <h2 style={{ textAlign: "center" }}>Quản Lý Danh Mục</h2>
          {selectedNode ? (
            <div>
              <p><strong>Tên danh mục:</strong> {selectedNode.cateName}</p>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddCategory(true)}>
                  Thêm Danh Mục Con
                </Button>
                <Button type="primary" icon={<EditOutlined />} onClick={handleEditCategory}>
                  Sửa
                </Button>
                <Button danger icon={<DeleteOutlined />} onClick={handleDeleteCategory}>
                  Xóa
                </Button>
              </div>
            </div>
          ) : (
            <p>Vui lòng chọn danh mục để quản lý</p>
          )}
        </div>
        <Modal
          title={modalType === "add" ? "Thêm danh mục" : modalType === "add-child" ? "Thêm danh mục con" : "Chỉnh sửa danh mục"}
          visible={isModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
        >
          <Form form={form} layout="vertical">
            <Form.Item
              name="title"
              label="Tên danh mục"
              rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
            >
              <Input placeholder="Nhập tên danh mục" />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </>
  );
};

export default CategoryManager;
