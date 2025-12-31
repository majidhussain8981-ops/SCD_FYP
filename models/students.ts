import mongoose from "mongoose"; // npm i mongoose

const StudentSchema = new mongoose.Schema(
  {
    name: String,
    fatherName: String,
    rollNumber: String,
    department: String,
    program: String,
    semester: Number,
    contact: String,
    email: String,
    address: String,
    admissionYear: Number,
    photo: String,
  },
  { timestamps: true }
);

export default  mongoose.models.Student ||
  mongoose.model("Student", StudentSchema);
