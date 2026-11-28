const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const api = require("./routers/api.routes");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");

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

app.use(notFound);
app.use(errorHandler);

module.exports = app;
