export const validateProductId = (req, res, next) => {
  const productId = Number(req.params.id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a positive integer",
      data: null
    });
  }

  next();
};