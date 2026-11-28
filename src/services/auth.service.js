const { prisma } = require("../config/db");

const registerService = async (username, email, password) => {
  const result = await prisma.user.create({
    data: {
      username,
      email,
      password,
    },
    select: {
      id: true,
      username: true,
      email: true,
      createdAt: true,
    },
  });

  return result;
};

const loginService = async (identifier) => {
  const result = await prisma.user.findFirst({
    where: {
      OR: [{ username: identifier }, { email: identifier }],
    },
    select: {
      id: true,
      username: true,
      email: true,
      password: true,
    },
  });

  return result;
};

module.exports = {
  registerService,
  loginService,
};
