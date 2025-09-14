import axios from "axios";

export const moneyGuardAPI = axios.create({
  baseURL: import.meta.env.MGbyFRONTIO_API_URL || "http://localhost:3000/",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});
