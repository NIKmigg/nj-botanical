import mongoose from "mongoose";
import { logger } from "../utils/logger";

export const connectDB = async (): Promise<void> => {
  const dbUrl = process.env.DB_URL;

  if (!dbUrl) {
    logger.error("DB_URL is missing in environment variables");
    process.exit(1);
  }

  try {
    await mongoose.connect(dbUrl);
    logger.info("MongoDB connected");
  } catch (error: unknown) {
    if (error instanceof Error) {
      logger.error(
        { err: { message: error.message, stack: error.stack } },
        "Database connection failed",
      );
    } else {
      logger.error({ err: error }, "Database connection failed");
    }
    process.exit(1);
  }
};
