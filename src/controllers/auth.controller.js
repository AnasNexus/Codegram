const { registerService, loginService } = require("../services/auth.service");
const CheckIfExists = require("../services/exists.service");
const bcrypt = require("bcrypt");

const { GenerateToken } = require("../utils/generateToken");
const AppError = require("../utils/AppError");

const register = async (req, res, next) => {
  try {
    const { username, password, email } = req.body;

    const alreadyExists = await CheckIfExists(username, email);

    if (alreadyExists) {
      throw new AppError("Username or Email already exists", 409);
    }

    const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_ROUNDS));

    const hashed = await bcrypt.hash(password, salt);

    const registerRes = await registerService(username, email, hashed);

    const token = GenerateToken({ id: registerRes.id }, res);

    return res.status(201).json({
      success: true,
      result: registerRes,
      token,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const result = await loginService(username);

    if (!result) {
      throw new AppError("Invalid username or password", 401);
    }

    const isCompare = await bcrypt.compare(password, result.password);

    if (!isCompare) {
      throw new AppError("Invalid username or password", 401);
    }

    const token = GenerateToken({ id: result.id }, res);

    return res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res, next) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, logout };
