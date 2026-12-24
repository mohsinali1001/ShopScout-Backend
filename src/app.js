import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import requestLogger from "./middleware/requestLogger.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

import { successResponse } from "./utils/apiResponse.js";
import productRoutes from "./features/products/product.routes.js";

const app = express();

app.use(cors({
  origin: env.frontendUrl,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.get("/api/health", (req, res) => {
  return successResponse(res, "ShopScout API is running", {
    status: "healthy",
    environment: env.nodeEnv
  });
});

app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;