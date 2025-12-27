// src/api/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    // 🔥 IMPORTANT: NO Bearer
    config.headers.Authorization = token;
  }

  return config;
});


export default instance;
