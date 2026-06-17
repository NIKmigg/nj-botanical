import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/database";
import pino from "pino";
//import { seedGardenProducts } from "./modules/product/product.seed";

const logger = pino();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  //await seedGardenProducts();

  app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });
};

startServer();
