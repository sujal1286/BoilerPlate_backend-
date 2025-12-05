import app from "./app";
import { connectDB, sequelize } from "@config/database";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  await sequelize.sync(); // creates tables automatically
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
