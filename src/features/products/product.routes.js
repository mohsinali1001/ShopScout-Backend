import { Router } from "express";

import {
  fetchProducts,
  fetchProductById
} from "./product.controller.js";

import { validateProductId } from "./product.validator.js";

const router = Router();

router.get("/", fetchProducts);

router.get("/:id", validateProductId, fetchProductById);

export default router;