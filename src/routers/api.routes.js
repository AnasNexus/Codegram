const express = require("express");
// Define Router
const api = express.Router();
// Routers
const authRouter = require("./auth.routes");
const PostersRouter = require("./posters.routes");

api.use("/auth", authRouter);
api.use("/posters", PostersRouter);
module.exports = api;
