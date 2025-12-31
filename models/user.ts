import mongoose from "mongoose"; // npm i mongoose

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ["student", "admin"] },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
