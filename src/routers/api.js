const express = require("express");
// Define Router
const api = express.Router();

// Express-Rate-Limit
const { limiter, authLimiter } = require("../middlewares/ratelimit");

// Routers
const authRouter = require("./auth");

api.use("/auth", authRouter);

module.exports = api;
