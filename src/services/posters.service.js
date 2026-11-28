const { prisma } = require("../config/db");
const { Prisma } = require("@prisma/client");

const addPosterService = async (next) => {};
const getPostersService = async (next) => {};
const removePosterService = async (next) => {};
const updatePosterService = async (next) => {};

module.exports = {
  addPosterService,
  getPostersService,
  removePosterService,
  updatePosterService,
};
