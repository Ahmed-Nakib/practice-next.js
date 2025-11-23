import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URI as string;

if (!MONGODB_URL) throw new Error("Please define MONGODB_URL in .env");

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(MONGODB_URL);
  console.log("MongoDB Connected");
};
