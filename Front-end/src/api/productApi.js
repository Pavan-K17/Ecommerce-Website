import api from "./axiosConfig";

export const getProducts = () => api.get("/products");
export const addProduct = (product) => api.post("/products", product);
