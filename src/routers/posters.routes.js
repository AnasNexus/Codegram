const express = require("express");

const { postersLimiter } = require("../middlewares/ratelimit.middleware");

// Controllers:

const {
  addPosterController,
  getPostersController,
  removePosterController,
  updatePosterController,
} = require("../controllers/posters.controller");
const authToken = require("../middlewares/auth.middleware");

const posters = express.Router();

posters.use(postersLimiter);
posters.use(authToken);

posters.post("/add-poster", addPosterController);
posters.delete("/remove-poster", removePosterController);
posters.put("/update-poster", updatePosterController);
posters.get("/get-posters", getPostersController);

module.exports = posters;
