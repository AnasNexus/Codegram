const jwt = require("jsonwebtoken");

const GenerateToken = (user, res) => {
  const payaload = {
    username: user.username,
    email: user.email,
    uuid: user.uuid,
  };
  const token = jwt.sign(payaload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  res.cookie("token", token, {
    MaxAge: 1000 * 60 * 60 * 24 * 7,
    sameSite: false,
    secure: process.env.NODE_ENV === "production",
  });

  return token;
};

module.exports = { GenerateToken };
