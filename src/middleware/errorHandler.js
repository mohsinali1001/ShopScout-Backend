const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.response) {
    statusCode = err.response.status === 404 ? 404 : 502;

    message = err.response.status === 404
      ? "Product not found"
      : "External product service failed";
  } else if (err.request) {
    statusCode = 503;
    message = "External product service is unavailable";
  }

  if (statusCode >= 500) {
    console.error(err.message);
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? message : message,
    data: null
  });
};

export default errorHandler;