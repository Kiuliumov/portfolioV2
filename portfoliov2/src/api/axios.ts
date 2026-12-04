import axios from "axios";
import config from "../config.json";

const api = axios.create({
  baseURL: config.apiRootURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default api;
