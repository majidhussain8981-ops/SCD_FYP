import { connectDB } from "@/lib/mongoDB"; // imports adjust karlena
import Student from "@/models/students";
import Course from "@/models/course";
import Admin  from "@/models/admin";
import Attendance from "@/models/attendance";
import User from "@/models/user";
import { initialAdmins,initialUsers } from "@/lib/auth-data-store";
import { initialAttendance, initialStudents, initialCourses } from "@/lib/data-store";

const seed = async () => {
  await connectDB();

  await Student.insertMany(initialStudents);
  await Course.insertMany(initialCourses);
  await User.insertMany(initialUsers);
  await Admin.insertMany(initialAdmins);
  await Attendance.insertMany(initialAttendance);

  console.log("Database seeded successfully");
  process.exit(0);
};

seed();
