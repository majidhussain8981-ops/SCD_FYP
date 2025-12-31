import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    position: String,
    department: String,
    contact: String,
  },
  { timestamps: true }
);

export default mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
