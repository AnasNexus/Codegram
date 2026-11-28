const { Prisma } = require("@prisma/client");
const logger = require("../config/logger");

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 409;
      message = "This value already exists";
    }

    if (err.code === "P2025") {
      statusCode = 404;
      message = "Record not found";
    }
  }

  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired";
  }

  if (res.headersSent) {
    return next(err);
  }

  if (statusCode === 500) {
    logger.error("Internal Server Error");
  }

  return res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === "production" && statusCode === 500
        ? "Internal Server Error"
        : message,
  });
};

module.exports = errorHandler;
