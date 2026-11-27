const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const api = require("./routers/api");

const app = express();

// Middleware
app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routers
app.use("/api", api);

module.exports = app;
