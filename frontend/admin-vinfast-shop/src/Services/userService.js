import axiosInstance from "../utils/auth";

export const getUsers = async () => {
  try {
    const response = await axiosInstance.get("/users");
    return response.data.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const getUserById = async (id) => {
  try {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

export const createUser = async (values) => {
  const response = await axiosInstance.post("/users", values);
  if (response.status === 200) {
    return { success: true, message: "Thêm người dùng thành công!" };
  } else {
    return { success: false, message: "Có lỗi xảy ra khi thêm người dùng." };
  }
};

export const updateUser = async (id, values) => {
  try {
    const response = await axiosInstance.put(`/users/${id}`, values);
    console.log(response.status);
    if (response.status === 200) {
      return { success: true, message: "Cập nhật người dùng thành công!" };
    } else {
      return {
        success: false,
        message: "Có lỗi xảy ra khi cập nhật người dùng.",
      };
    }
  } catch (error) {
    console.error("Error update user:", error);
    return {
      success: false,
      message: "Không thể kết nối với server hoặc có lỗi xảy ra.",
    };
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await axiosInstance.delete(`/users/${id}`);
    return response;
  } catch (error) {
    console.error("Error delete user:", error);
    throw error;
  }
};

// API: Get customer revenue
export const getCustomerRevenue = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/customer-revenue"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching customer revenue:", error);
    throw error;
  }
};

// API: Get user activity by time
export const getUserActivityByTime = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/user-activity"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching user activity by time:", error);
    throw error;
  }
};

// API: Get product interactions
export const getProductInteractions = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/product-interactions"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching product interactions:", error);
    throw error;
  }
};

// API: Get top 3 spending customers
export const getTop3SpendingCustomers = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/top-spenders"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching top 3 spending customers:", error);
    throw error;
  }
};

// API: Analyze order behavior
export const getOrderBehaviorAnalysis = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/order-behavior"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching order behavior analysis:", error);
    throw error;
  }
};

// API: Get less active customers
export const getInactiveCustomersOver180days = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/less-active-customers"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching inactive customers over 180 days:", error);
    throw error;
  }
};

// API: Get RFM analysis
export const getRFMAnalysis = async () => {
  try {
    const response = await axiosInstance.get(
      "/users/user-analyst/rfm-analysis"
    );
    return response.data.data; // Giả sử dữ liệu trả về nằm trong trường `data`
  } catch (error) {
    console.error("Error fetching RFM analysis:", error);
    throw error;
  }
};
