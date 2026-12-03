import mongoose from "mongoose";
// import dotenv from "dotenv";
// dotenv.config();

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://yubarajhahra_db_user:2OWCxbGm2EffABSP@cluster0.q0atgye.mongodb.net/trawenza");
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("error to connect DB", error);
    process.exit(1);
  }
};
