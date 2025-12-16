import axios from "./axiosConfig";

export const getProducts = async () => {
  return await axios.get("/productDetails");
};

export const addProduct = async (productData) => {
  return await axios.post("/addProduct", productData, {
    headers: {
      Authorization: localStorage.getItem("token"),
    },
  });
};

export const deleteProduct = async (productId) => {
  return await axios.delete(`/deleteProduct/${productId}`, {
    headers: {
      Authorization: localStorage.getItem("token"),
    },
  });
};

export const getProductById = async (productId) => {
  return axios.get(`/getProductById/${productId}`, {
    headers: {
      Authorization: localStorage.getItem("token"),
    },
  });
};

export const updateProduct = async (productId, updatedData) => {
  return axios.put(`/updateProduct/${productId}`, updatedData, {
    headers: {
      Authorization: localStorage.getItem("token"),
    },
  });
};