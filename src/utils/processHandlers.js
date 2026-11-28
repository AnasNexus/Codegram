const processHandlers = () => {
  process.on("uncaughtException", (error) => {
    console.error("UNCAUGHT EXCEPTION!");
    console.error(error.name, error.message);

    process.exit(1);
  });

  process.on("unhandledRejection", (reason) => {
    console.error("UNHANDLED REJECTION!");
    console.error(reason);

    process.exit(1);
  });
};

module.exports = processHandlers;
