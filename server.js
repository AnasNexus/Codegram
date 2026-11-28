require("dotenv").config();

const app = require("./src/app");
const { connectDB } = require("./src/config/db");
const logger = require("./src/config/logger");

const processHandlers = require("./src/utils/processHandlers");

processHandlers();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error({ err: error }, "Error while starting server");
    process.exit(1);
  }
};

startServer();
