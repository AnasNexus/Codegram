const { PrismaMariaDb } = require("@prisma/adapter-mariadb");
const { PrismaClient } = require("@prisma/client");
const logger = require("./logger");

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

const connectDB = async () => {
  try {
    await prisma.$connect();
    logger.info("DB Connected Successfuly");
  } catch (error) {
    logger.error({ err: error }, "Error While Connection To The DB");
    process.exit(1);
  }
};

const disconnect = async () => {
  await prisma.$disconnect();
};
module.exports = { prisma, disconnect, connectDB };
