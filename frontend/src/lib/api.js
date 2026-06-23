import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const WHATSAPP_NUMBER = "919999999999"; // placeholder, configurable
export const COMPANY = {
  name: "Manibhadra Stone LLP",
  tagline: "Building Trust in Stone",
  email: "sales@manibhadrastone.com",
  phone: "+91 99999 99999",
  address: "Manibhadra Stone Yard, Granite Quarter, India",
};
