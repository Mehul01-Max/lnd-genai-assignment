import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

export async function connectDb() {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
}
