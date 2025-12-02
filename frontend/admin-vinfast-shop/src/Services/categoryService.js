import axiosInstance from "../utils/auth";

export const getCategories = async () => {
  try {
    const response = await axiosInstance.get("/categories");
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const addCategory = async (category) => {
  const response = await axiosInstance.post("/categories", category);
  console.log(response.data);
  return response.data;
};

export const editCategory = async (id, category) => {
  const response = await axiosInstance.put(`/categories/${id}`, category);
  console.log(response.data);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await axiosInstance.delete(`/categories/${id}`);
  console.log(response.data);
  return response.data;
};
