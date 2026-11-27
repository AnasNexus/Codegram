require("dotenv").config();
const app = require("./src/app");
const { connectDB } = require("./src/config/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    console.log("Server Is Running On : ", `https://localhost:${PORT}`);
  } catch (error) {
    console.error(error);
    return process.exit(1);
  }
};

app.listen(PORT, () => {
  startServer();
});
