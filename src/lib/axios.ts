import axios from "axios";

export const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "https://69c3bcd9b780a9ba03e7c512.mockapi.io/duy",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
