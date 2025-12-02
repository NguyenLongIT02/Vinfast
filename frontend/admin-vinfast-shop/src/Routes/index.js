import React from "react";
import { Navigate } from "react-router-dom";
import LayoutDefault from "../Layout/LayoutDefault";
import Dashboard from "../Pages/Dashboard/Dashboard";
import ProductEdit from "../Pages/ProductManagement/ProductEdit/productedit";
import ProductList from "../Pages/ProductManagement/ProductList/productlist";
import CRM from "../Pages/Dashboard/crm";
import CategoryManager from "../Pages/CategoryManager/category";
import UserList from "../Pages/UserManagement/UserListManagement/userlist";
import UserCreate from "../Pages/UserManagement/UserCreate/userCreate";
import UserEdit from "../Pages/UserManagement/UserEdit/userEdit";
import CreateProduct from "../Pages/ProductManagement/ProductCreate/productCreate";
import AdminLogin from "../Pages/Login/login";
const isAuthenticated = () => {
  // Logic kiểm tra trạng thái đăng nhập
  // Ví dụ: kiểm tra token trong localStorage hoặc Redux store
  return localStorage.getItem("authToken") !== null;
};

// Component PrivateRoute
const PrivateRoute = ({ element }) => {
  return isAuthenticated() ? element : <Navigate to="/login" />;
};

export const routes = [
  {
    path: "/login",
    element: <AdminLogin />,
  },
  {
    path: "/",
    element: isAuthenticated() ? <LayoutDefault /> : <Navigate to="/login" />,
    children: [
      {
        path: "/",
        element: <PrivateRoute element={<Dashboard />} />,
      },
      {
        path: "/crm",
        element: <PrivateRoute element={<CRM />} />,
      },
      {
        path: "/products",
        element: <PrivateRoute element={<ProductList />} />,
      },
      {
        path: "/products/edit/:id",
        element: <PrivateRoute element={<ProductEdit />} />,
      },
      {
        path: "/products/add/",
        element: <PrivateRoute element={<CreateProduct />} />,
      },
      {
        path: "/categories",
        element: <PrivateRoute element={<CategoryManager />} />,
      },
      {
        path: "/users",
        element: <PrivateRoute element={<UserList />} />,
      },
      {
        path: "/users/add",
        element: <PrivateRoute element={<UserCreate />} />,
      },
      {
        path: "/users/edit/:id",
        element: <PrivateRoute element={<UserEdit />} />,
      },
    ],
  },
];
