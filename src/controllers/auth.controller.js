const { registerService, loginService } = require("../services/auth.service");
const CheckIfExists = require("../services/exists.service");
const bcrypt = require("bcrypt");
const { GenerateToken } = require("../utils/generateToken");

const register = async (req, res, next) => {
  try {
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ success: false, msg: "Mssing Data" });
    }

    const AlreadyExists = await CheckIfExists(username, email);

    if (!AlreadyExists) {
      const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_ROUNDS));
      const hashed = await bcrypt.hash(password, salt);

      const registerRes = await registerService(username, email, hashed, next);

      const token = GenerateToken({ username, password, email }, res);
      return res.status(201).json({
        success: true,
        result: registerRes,
        token: token,
      });
      //
    }
    return res.status(409).json({
      success: false,
      msg: "conflict",
    });
  } catch (error) {
    next(error);
  }
};
const login = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      msg: "Missing Data",
    });
  }

  try {
    const result = await loginService(username);
    if (result) {
      const is_compare = await bcrypt.compare(password, result.password);
      if (is_compare) {
        console.log(result);
        const token = GenerateToken(result, res);
        return res.status(200).json({
          success: true,
          token: token,
        });
      }
      return res.status(401).json({
        success: false,
        msg: "Invalid username or Password",
      });
    }
    return res.status(401).json({
      success: false,
      msg: "Invalid username or Password",
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res, next) => {
  try {
    res.cookie("token", "", {
      MaxAge: Date.now(),
    });
    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, logout };
