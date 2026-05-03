import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

export const connectDB = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error("MONGO_URI not defined");
    }

    if (mongoose.connection.readyState >= 1) return;

    console.log("Connecting DB...");
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB ERROR:", error);
    throw error;
  }
};