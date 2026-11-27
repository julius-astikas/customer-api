const express = require("express");
const sequelize = require("./config/database");
const customerRoutes = require("./routes/customerRoutes");

const app = express();
const PORT = 3000;

// Allow the API to receive JSON data.
app.use(express.json());

app.use("/customers", customerRoutes);

// Initialize the database before accepting HTTP requests.
const startServer = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log("Database connected successfully");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
