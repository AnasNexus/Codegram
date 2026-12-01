const jwt = require("jsonwebtoken");
const logger = require("../config/logger");

const authToken = (req, res, next) => {
  const authHeaders = req.headers.authorization;

  if (!authHeaders || !authHeaders.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      msg: "Invalid or Expired Token",
    });
  }

  const token = authHeaders.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    logger.error("JWT Auth Error:", error);

    return res.status(401).json({
      success: false,
      msg: "Invalid or Expired Token",
    });
  }
};

module.exports = authToken;
