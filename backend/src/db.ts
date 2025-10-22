import mongoose from "mongoose";
const { MONGO_URI = "mongodb://db:27017/tasksdb" } = process.env;

export async function connectDB() {
  if (!MONGO_URI) throw new Error("Falta MONGO_URI");
  await mongoose.connect(MONGO_URI);
  console.log("[db] Conectado a Mongo:", MONGO_URI);
}
