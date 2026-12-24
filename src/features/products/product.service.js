import externalApi from "../../config/externalApi.js";

export const getAllProducts = async () => {
  const response = await externalApi.get("/products", {
    params: {
      limit: 0
    }
  });

  return {
    products: response.data.products,
    total: response.data.total
  };
};

export const getProductById = async (productId) => {
  const response = await externalApi.get(`/products/${productId}`);

  return response.data;
};