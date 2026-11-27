const { prisma } = require("../config/db");
const { Prisma } = require("@prisma/client");
const CheckIfExists = async (username, email) => {
  try {
    const result = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    });

    if (result) {
      return true;
    }
    return false;
  } catch (error) {
    throw error;
  }
};

module.exports = CheckIfExists;
