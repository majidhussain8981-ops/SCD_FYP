import mongoose from "mongoose"; // run in terminal: npm i mongoose

const MONGODB_URI =
  "mongodb+srv://majidhussain8981_db_user:9a4y9mJODplZULcO@cluster0.17mad23.mongodb.net/?appName=Cluster0";

if (!MONGODB_URI) {
  throw new Error("issue in mongoDB url");
}

export const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};
