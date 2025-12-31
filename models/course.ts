import mongoose from "mongoose"; // npm i mongoose

const CourseSchema = new mongoose.Schema({
  code: String,
  name: String,
  credits: Number,
  semester: Number,
  instructor: String,
});

export default  mongoose.models.Course || mongoose.model("Course", CourseSchema);
