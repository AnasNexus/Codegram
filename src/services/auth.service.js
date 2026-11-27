const { prisma } = require("../config/db");
const { Prisma } = require("@prisma/client");
const registerService = async (username, email, password, next) => {
  try {
    const result = await prisma.user.create({
      data: {
        username,
        email,
        password,
      },
    });

    return result;
  } catch (error) {
    next(error);
  }
};

const loginService = async (username, next) => {
  try {
    const result = await prisma.user.findFirst({
      where: {
        username,
      },
      select: {
        username: true,
        email: true,
        id: true,
        password: true,
      },
    });

    return result;
  } catch (error) {
    next(error);
  }
};

module.exports = { registerService, loginService };
