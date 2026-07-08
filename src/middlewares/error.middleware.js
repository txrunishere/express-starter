import { env } from "../config/env.config.js";

export function globalErrorHandler(err, req, res, next) {
  const error = { ...err };

  error.status = err.status || "error";
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  if (env.NODE_ENV === "development") {
    return res.status(error.statusCode).json({
      message: error.message,
      status: error.status,
      stack: err.stack,
      error,
    });
  }

  if (error.isOperational) {
    return res
      .status(error.statusCode)
      .json({ status: error.status, message: error.message });
  }

  return res.status(500).json({
    status: "error",
    message: "Something went wrong",
  });
}
