import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config("./.env");

async function connectDB() {
  try {
    const mongooseConnectionString = await mongoose.connect(
      process.env.MONGO_URI,
    );
    return mongooseConnectionString;
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }
}

export default connectDB;
