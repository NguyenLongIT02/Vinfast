import React, { useEffect, useState } from "react";
import { Line, Column, DualAxes } from "@ant-design/charts";
import { Table, Row, Col, Card, Tag } from "antd";
import {
  getTop5BestSellingProducts,
  getMonthlyRevenue,
  getProductRevenue,
} from "../../Services/cartService";
import {
  getCustomerRevenue,
  getUserActivityByTime,
  getProductInteractions,
  getTop3SpendingCustomers,
  getOrderBehaviorAnalysis,
  getInactiveCustomersOver180days,
  getRFMAnalysis,
} from "../../Services/userService";

const formatCurrencyVND = (amount) => {
  return new Intl.NumberFormat("vi-VN", {
    currency: "VND",
    minimumFractionDigits: 0,
  }).format(amount);
};

const Dashboard = () => {
  const [top5SalesData, setTop5SalesData] = useState([]);
  const [data, setData] = useState([]);
  const [productRevenueData, setProductRevenueData] = useState([]);

  // New API Data
  const [customerRevenue, setCustomerRevenue] = useState([]);
  const [userActivity, setUserActivity] = useState([]);
  const [productInteractions, setProductInteractions] = useState([]);
  const [top3SpendingCustomers, setTop3SpendingCustomers] = useState([]);
  const [orderBehavior, setOrderBehavior] = useState([]);
  const [inactiveCustomers, setInactiveCustomers] = useState([]);
  const [rfmAnalysis, setRfmAnalysis] = useState([]);

  useEffect(() => {
    const fetchTop5SalesData = async () => {
      try {
        const response = await getTop5BestSellingProducts();
        setTop5SalesData(response);
      } catch (error) {
        console.error("Error fetching Top 5 Best Selling Products:", error);
      }
    };

    const fetchMonthlyRevenue = async () => {
      try {
        const response = await getMonthlyRevenue();
        setData(response);
      } catch (error) {
        console.error("Error fetching Monthly Revenue:", error);
      }
    };

    const fetchProductRevenue = async () => {
      try {
        const response = await getProductRevenue();
        setProductRevenueData(response);
      } catch (error) {
        console.error("Error fetching Product Revenue:", error);
      }
    };

    // Fetch additional user-related APIs
    const fetchCustomerRevenue = async () => {
      try {
        const response = await getCustomerRevenue();
        setCustomerRevenue(response);
      } catch (error) {
        console.error("Error fetching Customer Revenue:", error);
      }
    };

    const fetchUserActivity = async () => {
      try {
        const response = await getUserActivityByTime();
        setUserActivity(response);
      } catch (error) {
        console.error("Error fetching User Activity by Time:", error);
      }
    };

    const fetchProductInteractions = async () => {
      try {
        const response = await getProductInteractions();
        setProductInteractions(response);
      } catch (error) {
        console.error("Error fetching Product Interactions:", error);
      }
    };

    const fetchTop3SpendingCustomers = async () => {
      try {
        const response = await getTop3SpendingCustomers();
        setTop3SpendingCustomers(response);
      } catch (error) {
        console.error("Error fetching Top 3 Spending Customers:", error);
      }
    };

    const fetchOrderBehaviorAnalysis = async () => {
      try {
        const response = await getOrderBehaviorAnalysis();
        setOrderBehavior(response);
      } catch (error) {
        console.error("Error fetching Order Behavior Analysis:", error);
      }
    };

    const fetchInactiveCustomers = async () => {
      try {
        const response = await getInactiveCustomersOver180days();
        setInactiveCustomers(response);
      } catch (error) {
        console.error("Error fetching Inactive Customers:", error);
      }
    };

    const fetchRFMAnalysis = async () => {
      try {
        const response = await getRFMAnalysis();
        setRfmAnalysis(response);
      } catch (error) {
        console.error("Error fetching RFM Analysis:", error);
      }
    };

    // Call all the fetch functions
    fetchTop5SalesData();
    fetchMonthlyRevenue();
    fetchProductRevenue();
    fetchCustomerRevenue();
    fetchUserActivity();
    fetchProductInteractions();
    fetchTop3SpendingCustomers();
    fetchOrderBehaviorAnalysis();
    fetchInactiveCustomers();
    fetchRFMAnalysis();
  }, []);

  // Config for Monthly Revenue (Line Chart)
  const monthlyRevenueConfig = {
    data: data,
    xField: "month",
    yField: "totalRevenue",
    lineStyle: {
      stroke: "#5B8FF9",
      lineWidth: 3,
    },
    point: {
      size: 5,
      shape: "circle",
    },
    tooltip: {
      items: [
        { channel: "x", name: "Tháng", color: "#F6C76E" },
        {
          channel: "y",
          name: "Tổng tiền",
          field: "totalRevenue",

          valueFormatter: (d) => formatCurrencyVND(d),
        },
      ],
    },
  };

  const productInteractionConfig = {
    data: productInteractions,
    xField: "productName",
    legend: true,
    children: [
      {
        type: "interval",
        yField: "totalRevenue",
        style: { maxWidth: 80 },
      },
      {
        type: "line",
        yField: "quantitySold",
        style: { lineWidth: 2 },
      },
    ],
    tooltip: {
      items: [
        { channel: "x", name: "Tên Xe", color: "#F6C76E" },
        {
          channel: "y",
          valueFormatter: (d) => formatCurrencyVND(d),
        },
      ],
    },
  };

  const OrderBehaviorAnalysisConfig = {
    data: orderBehavior,
    xField: "username",
    legend: true,
    children: [
      {
        type: "interval",
        yField: "totalOrders",
        style: { maxWidth: 80 },
      },
      {
        type: "line",
        yField: "averageItemsPerOrder",
        style: { lineWidth: 2 },
      },
    ],
    tooltip: {
      items: [
        { channel: "x", name: "Tên Người DÙng", color: "#F6C76E" },
        {
          channel: "y",
          valueFormatter: (d) => formatCurrencyVND(d),
        },
      ],
    },
  };


  const Less180DayConfig = {
    data: inactiveCustomers,
    xField: "username",
    legend: true,
    children: [
      {
        type: "interval",
        yField: "purchaseFrequency",
        style: { maxWidth: 80 },
      },
      {
        type: "line",
        yField: "lastPurchaseDays",
        style: { lineWidth: 2 },
      },
    ],
    tooltip: {
      items: [
        { channel: "x", name: "Tên Người DÙng", color: "#F6C76E" },
        {
          channel: "y",
          valueFormatter: (d) => formatCurrencyVND(d),
        },
      ],
    },
  };

  const revenuePerPersonConfig = {
    data: customerRevenue,
    xField: "username",
    yField: "totalSpent",
    color: "#4CAF50",
    tooltip: {
      items: [
        { channel: "x", name: "Khách Hàng", color: "#F6C76E" },
        {
          channel: "y",
          name: "Tổng tiền",
          field: "totalSpent",
          valueFormatter: (d) => d.toLocaleString(),
        },
      ],
    },
  };

  const activeUsersConfig = {
    data: userActivity.map((item) => ({
      month: `${item.month}`,
      activeUsers: item.activeUsers,
    })),
    xField: "month",
    yField: "activeUsers",
    color: "#5B8FF9",
    tooltip: {
      items: [
        { channel: "x", name: "Tháng", color: "#F6C76E" },
        { channel: "y", name: "Số Lượng Người Dùng", field: "activeUsers" },
      ],
    },
  };

  const productRevenueConfig = {
    data: {
      value: productRevenueData,
    },
    xField: "productName",
    yField: "totalRevenue",
    color: "#61DDAA",
    tooltip: {
      items: [
        { channel: "x", name: "Tên Xe", color: "#F6C76E" },
        {
          channel: "y",
          name: "Tổng Doanh Thu",
          field: "totalRevenue",
          valueFormatter: (d) => formatCurrencyVND(d),
        },
      ],
    },
  };

  const top5SalesColumns = [
    { title: "Sản Phẩm", dataIndex: "productName", key: "productName" },
    { title: "Số Lượng Bán", dataIndex: "totalQuantity", key: "totalQuantity" },
    {
      title: "Tổng Doanh Thu",
      dataIndex: "totalRevenue",
      key: "totalRevenue",
      render: (text) => formatCurrencyVND(text),
    },
  ];

  const RFMcolumns = [
    {
      title: "Tên Tài Khoản",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Phân Đoạn Hoạt Động",
      dataIndex: "recencySegment",
      key: "recencySegment",
      render: (recencySegment) => {
        let color;
        let label;
        switch (recencySegment) {
          case "Very Active":
            color = "green";
            label = "Rất Tích Cực";
            break;
          case "Active":
            color = "blue";
            label = "Tích Cực";
            break;
          case "Less Active":
            color = "volcano";
            label = "Ít Tích Cực";
            break;
          default:
            color = "gray";
            label = "Không Xác Định";
        }
        return <Tag color={color}>{label}</Tag>;
      },
    },
    {
      title: "Tần Suất Mua Sắm",
      dataIndex: "frequencySegment",
      key: "frequencySegment",
      render: (frequencySegment) => {
        let color;
        let label;
        switch (frequencySegment) {
          case "Frequent Buyer":
            color = "green";
            label = "Mua Thường Xuyên";
            break;
          case "Occasional Buyer":
            color = "blue";
            label = "Mua Thỉnh Thoảng";
            break;
          case "Rare Buyer":
            color = "volcano";
            label = "Ít Mua";
            break;
          default:
            color = "gray";
            label = "Không Xác Định";
        }
        return <Tag color={color}>{label}</Tag>;
      },
    },
    {
      title: "Phân Khúc Tiền Tệ",
      dataIndex: "monetarySegment",
      key: "monetarySegment",
      render: (monetarySegment) => {
        let color;
        let label;
        switch (monetarySegment) {
          case "High Spender":
            color = "green";
            label = "Chi Tiêu Cao";
            break;
          case "Medium Spender":
            color = "blue";
            label = "Chi Tiêu Vừa";
            break;
          case "Low Spender":
            color = "volcano";
            label = "Chi Tiêu Thấp";
            break;
          default:
            color = "gray";
            label = "Không Xác Định";
        }
        return <Tag color={color}>{label}</Tag>;
      },
    },
  ];

  const TopSpendingColumns = [
    {
      title: 'Tên tài khoản',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: 'Số lượng sản phẩm mua',
      dataIndex: 'productsBought',
      key: 'productsBought',
      render: (productsBought) => {
        let color = productsBought > 5 ? 'green' : productsBought > 2 ? 'orange' : 'red';
        return <Tag color={color}>{productsBought}</Tag>;
      },
    },
    {
      title: 'Tổng chi tiêu (VND)',
      dataIndex: 'totalSpent',
      key: 'totalSpent',
      render: (totalSpent) => {
        let color = totalSpent > 10000000000 ? 'gold' : totalSpent > 8000000000 ? 'blue' : 'purple';
        return <Tag color={color}>{totalSpent.toLocaleString()} ₫</Tag>;
      },
    },
  ];
  
  

  return (
    <div>
      {/* Doanh Thu Hàng Tháng */}
      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={24}>
          <Card title="Doanh Thu Hàng Tháng" bordered={true}>
            <Line {...monthlyRevenueConfig} />
          </Card>
        </Col>
      </Row>

      {/* Doanh Thu Theo Sản Phẩm & Top 5 Sản Phẩm Bán Chạy Nhất */}
      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={15}>
          <Card title="Doanh Thu Theo Sản Phẩm" bordered={true}>
            <Column {...productRevenueConfig} />
          </Card>
        </Col>
        <Col span={9}>
          <Card title="Top 5 Sản Phẩm Bán Chạy Nhất" bordered={true}>
            <Table
              columns={top5SalesColumns}
              dataSource={top5SalesData}
              pagination={false}
              rowKey="productName"
            />
          </Card>
        </Col>
      </Row>

      {/* Doanh Thu Hàng Tháng */}
      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={12}>
          <Card title="Doanh Thu Theo Khách Hàng" bordered={true}>
            <Column {...revenuePerPersonConfig} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Số Lượng Người Dùng Tiếp Cận Theo Tháng" bordered={true}>
            <Line {...activeUsersConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={24}>
          <Card title="Thống Kê Sản Phẩm" bordered={true}>
            <DualAxes {...productInteractionConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={24}>
          <Card title="Thống Kê Giỏ Hàng" bordered={true}>
            <DualAxes {...OrderBehaviorAnalysisConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={24}>
          <Card title="Thống Kê RFM Khách Hàng" bordered={true}>
            <Table
              columns={RFMcolumns}
              dataSource={rfmAnalysis}
              pagination={true}
              rowKey="productName"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
        <Col span={14}>
          <Card title="Thông Tin Tài Khoản Ít Hoạt Động" bordered={true}>
            <DualAxes {...Less180DayConfig} />
          </Card>
        </Col>
        <Col span={10}>
          <Card title="Top3 Khách Hàng Nổi Bật" bordered={true}>
            <Table
              columns={TopSpendingColumns}
              dataSource={top3SpendingCustomers}
              pagination={true}
              rowKey="productName"
            />
          </Card>
        </Col>
      </Row>

      {/* Additional Sections for User Analytics */}
      <Row gutter={[16, 16]} style={{ marginTop: "20px" }}>
        {/* Add sections for other data like customer revenue, activity, etc. */}
      </Row>
    </div>
  );
};

export default Dashboard;
