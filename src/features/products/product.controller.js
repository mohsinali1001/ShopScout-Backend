import {
  getAllProducts,
  getProductById
} from "./product.service.js";

import { successResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";

export const fetchProducts = asyncHandler(async (req, res) => {
  const result = await getAllProducts();

  return successResponse(
    res,
    "Products retrieved successfully",
    result
  );
});

export const fetchProductById = asyncHandler(async (req, res) => {
  const product = await getProductById(Number(req.params.id));

  return successResponse(
    res,
    "Product retrieved successfully",
    product
  );
});