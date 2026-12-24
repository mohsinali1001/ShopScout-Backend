const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err.response) {
    // The external API replied with an error
    statusCode = err.response.status === 404 ? 404 : 502;
    message = statusCode === 404
      ? "Product not found"
      : "External product service failed";
  } else if (err.request) {
    // No reply from the external API (timeout or network failure)
    statusCode = 503;
    message = "External product service is unavailable";
  } else if (statusCode >= 500) {
    // Unexpected error: keep the details on the server only
    message = "Internal server error";
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    data: null
  });
};

export default errorHandler;