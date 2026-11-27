const jwt = require("jsonwebtoken");
const authToken = (req, res, next) => {
  const authHeaders = req.headers.authrization;

  if (!authHeaders) {
    return res
      .status(401)
      .json({ success: false, msg: "Invalid or Expired Token ..." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    console.error(error);
    return res
      .status(401)
      .json({ success: false, msg: "Invalid or Expired Token ..." });
  }
};

module.exports = authToken;
