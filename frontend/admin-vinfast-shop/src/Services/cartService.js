
import axiosInstance from "../utils/auth";

export const getTop5BestSellingProducts = async () => {
  try {
    const response = await axiosInstance.get("/carts/top-selling-product");
    return response.data;
  } catch (error) {
    console.error("Error fetching Top 5 Best Selling Products:", error);
    throw error;
  }
};

export const getMonthlyRevenue = async () => {
  try {
    const response = await axiosInstance.get("/carts/monthly-revenue");
    return response.data;
  } catch (error) {
    console.error("Error fetching Monthly Revenue:", error);
    throw error;
  }
};

export const getProductRevenue = async () => {
  try {
    const response = await axiosInstance.get("/carts/product-revenue");
    return response.data;
  } catch (error) {
    console.error("Error fetching Product Revenue:", error);
    throw error;
  }
};

export const getAllOrder = async () => {
  try {
    const response = await axiosInstance.get("/cartItems");
    return response.data;
  } catch (error) {
    console.error("Error fetching Carts:", error);
    throw error;
  }
};

export const deleteCartItem = async (id) => {
  try {
    const response = await axiosInstance.delete(`/cartItems/${id}`);
    return response;
  } catch (error) {
    console.error("Error delete user:", error);
    throw error;
  }
};
