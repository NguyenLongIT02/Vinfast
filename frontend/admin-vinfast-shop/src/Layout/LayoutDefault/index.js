import { Layout } from "antd";
import { Content } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import "./layoutdefault.css";
import { useState } from "react";
import MenuSlider from "../../Components/MenuSlider";
import { Outlet } from "react-router-dom";

function LayoutDefault() {
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    window.location.reload();
  };

  return (
    <>
      <Layout className="layout-default">
        <header className="header">
          <div
            className={`header__logo ${
              collapsed ? "header__logo--collapsed" : ""
            }`}
          >
            <img
              src={
                !collapsed
                  ? "https://vinfastauto.com/themes/porto/img/new-home-page/VinFast-logo.svg"
                  : "https://vinfastauto.com/themes/porto/img/logo-mobile.svg"
              }
              alt="Logo"
            />
          </div>
          <div className="header__nav">
            <div className="header__nav-left">
              <div
                className="header__collapse"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </div>
            </div>
            <div className="header__nav-right">
              <button
                className="header__nav-right__btn"
                onClick={handleLogout}
                style={{
                  padding: "10px 20px",
                  fontSize: "14px",
                  cursor: "pointer",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                  backgroundColor: "transparent",
                  color: "#333",
                  fontWeight: "bold",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#f0f0f0";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                }}
              >
                Chào Manager, Đăng Xuất!
              </button>
            </div>
          </div>
        </header>
        <Layout>
          <Sider
            className={`slider ${collapsed ? "collapsed" : ""}`}
            collapsed={collapsed}
            onCollapse={setCollapsed}
            width={280}
            collapsedWidth={80}
            theme={"light"}
          >
            <MenuSlider collapsed={collapsed} />
          </Sider>
          <Content className={`page-container ${collapsed ? "collapsed" : ""}`}>
            <div className="main-content">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </>
  );
}

export default LayoutDefault;
