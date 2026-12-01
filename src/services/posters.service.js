const { prisma } = require("../config/db");
const { Prisma } = require("@prisma/client");

const addPosterService = async (userid, title, description) => {
  const data = await prisma.post.create({
    data: {
      userId: userid,
      title: title,
      description: description,
    },
  });

  return data;
};
const getPostersService = async (userID) => {
  const posters = await prisma.post.findMany({
    where: { userId: userID },
  });

  return posters;
};
const removePosterService = async (next) => {};
const updatePosterService = async (next) => {};

module.exports = {
  addPosterService,
  getPostersService,
  removePosterService,
  updatePosterService,
};
