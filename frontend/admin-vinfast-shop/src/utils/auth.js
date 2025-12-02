import axios from "axios";

// Function to get the auth token from localStorage
const getAuthToken = () => {
  const authToken = localStorage.getItem("authToken");
  let accessToken = "";

  if (authToken) {
    try {
      const parsedToken = JSON.parse(authToken);
      accessToken = parsedToken.accessToken || "";
    } catch (error) {
      console.error("authToken không phải JSON hợp lệ:", error);
    }
  }

  return accessToken;
};

// Create an axios instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8081/api", // You can change this to your base URL
  timeout: 5000, // You can adjust this as well
});

// Add a request interceptor to add authToken to headers
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = getAuthToken();
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
