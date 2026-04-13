import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// This sends your token automatically after you login
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

export default API;
