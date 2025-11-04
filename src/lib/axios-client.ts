import axios from "axios";

const jikanApi = axios.create({
  baseURL: "https://api.jikan.moe/v4",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: add interceptors for logging or error handling
jikanApi.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios error:", error?.response?.status, error?.message);
    return Promise.reject(error);
  }
);

export default jikanApi;
