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

export const WHATSAPP_NUMBER = "919040678380";
export const COMPANY = {
  name: "Manibhadra Stone LLP",
  tagline: "Building Trust in Stone",
  email: "sales@manibhadrastone.com",
  phone: "+91 90406 78380",
  address: "Manibhadra Stone Yard, Granite Quarter, India",
};
