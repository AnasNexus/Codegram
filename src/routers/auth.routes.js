const express = require("express");
const authRouter = express.Router();

const { authLimiter } = require("../middlewares/ratelimit.middleware");
const { register, login, logout } = require("../controllers/auth.controller");
const Validator = require("../middlewares/Validators.middleware");
const { loginSchema, registerSchema } = require("../schema/auth.schema");

authRouter.use(authLimiter);

authRouter.post("/register", Validator(registerSchema), register);
authRouter.post("/login", Validator(loginSchema), login);
authRouter.post("/logout", logout);

module.exports = authRouter;
