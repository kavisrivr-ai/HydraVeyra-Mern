
import axios from "axios";

const ALLOWED_DOMAINS = [
  "http://localhost:5000"
];

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  (config) => {
    const requestURL = new URL(
      config.url || "",
      config.baseURL || API_BASE_URL
    );

    if (!ALLOWED_DOMAINS.includes(requestURL.origin)) {
      return Promise.reject(
        new Error("Untrusted API domain blocked!")
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
