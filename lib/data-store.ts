import mongoose from "mongoose"; // npm i mongoose

// Centralized data store with initial sample data
export interface student {
  id: string
  name: string
  fatherName: string
  rollNumber: string
  department: string
  program: string
  semester: number
  contact: string
  email: string
  address: string
  admissionYear: number
  photo?: string
}

export interface course {
  id: string
  code: string
  name: string
  credits: number
  semester: number
  instructor: string
}

export interface attendance {
  id: string
  studentId: string
  courseId: string
  date: string
  status: "present" | "absent" | "late"
}

export interface Grade {
  id: string
  studentId: string
  courseId: string
  marks: number
  grade: string
  semester: number
}

// Sample Data
export const initialStudents: student[] = [
  {
    id: "1",
    name: "Ali Ahmed",
    fatherName: "Ahmed Khan",
    rollNumber: "SP24-BSSE-001",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03001234567",
    email: "ali.ahmed@student.edu.pk",
    address: "Karachi, Pakistan",
    admissionYear: 2022,
  },
  {
    id: "2",
    name: "Fatima Hassan",
    fatherName: "Hassan Ali",
    rollNumber: "SP24-BSSE-002",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03009876543",
    email: "fatima.hassan@student.edu.pk",
    address: "Lahore, Pakistan",
    admissionYear: 2022,
  },
  {
    id: "3",
    name: "Muhammad Usman",
    fatherName: "Usman Khan",
    rollNumber: "SP24-BSSE-003",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03119999999",
    email: "muhammad.usman@student.edu.pk",
    address: "Islamabad, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "4",
    name: "Sara Ibrahim",
    fatherName: "Ibrahim Hassan",
    rollNumber: "SP24-BSSE-004",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 3,
    contact: "03215555555",
    email: "sara.ibrahim@student.edu.pk",
    address: "Rawalpindi, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "5",
    name: "Hassan Ali",
    fatherName: "Ali Khan",
    rollNumber: "SP24-BSSE-005",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 3,
    contact: "03046666666",
    email: "hassan.ali@student.edu.pk",
    address: "Multan, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "6",
    name: "Amina Khan",
    fatherName: "Khan Ahmed",
    rollNumber: "SP24-BSSE-006",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 2,
    contact: "03017777777",
    email: "amina.khan@student.edu.pk",
    address: "Faisalabad, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "7",
    name: "Omar Farooq",
    fatherName: "Farooq Hassan",
    rollNumber: "SP24-BSSE-007",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 2,
    contact: "03128888888",
    email: "omar.farooq@student.edu.pk",
    address: "Peshawar, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "8",
    name: "Zainab Malik",
    fatherName: "Malik Ali",
    rollNumber: "SP24-BSSE-008",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03219999999",
    email: "zainab.malik@student.edu.pk",
    address: "Quetta, Pakistan",
    admissionYear: 2022,
  },
  {
    id: "9",
    name: "Karim Abdullah",
    fatherName: "Abdullah Khan",
    rollNumber: "SP24-BSSE-009",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 3,
    contact: "03040000000",
    email: "karim.abdullah@student.edu.pk",
    address: "Hyderabad, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "10",
    name: "Nida Hussain",
    fatherName: "Hussain Hassan",
    rollNumber: "SP24-BSSE-010",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 2,
    contact: "03211111111",
    email: "nida.hussain@student.edu.pk",
    address: "Sukkur, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "11",
    name: "Adnan Khan",
    fatherName: "Khan Malik",
    rollNumber: "SP24-BSSE-011",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 1,
    contact: "03012222222",
    email: "adnan.khan@student.edu.pk",
    address: "Gujranwala, Pakistan",
    admissionYear: 2024,
  },
  {
    id: "12",
    name: "Layla Ahmed",
    fatherName: "Ahmed Hassan",
    rollNumber: "SP24-BSSE-012",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 1,
    contact: "03213333333",
    email: "layla.ahmed@student.edu.pk",
    address: "Sialkot, Pakistan",
    admissionYear: 2024,
  },
  {
    id: "13",
    name: "Tariq Hassan",
    fatherName: "Hassan Khan",
    rollNumber: "SP24-BSSE-013",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 3,
    contact: "03014444444",
    email: "tariq.hassan@student.edu.pk",
    address: "Bahawalpur, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "14",
    name: "Hiba Ali",
    fatherName: "Ali Hassan",
    rollNumber: "SP24-BSSE-014",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 2,
    contact: "03215555555",
    email: "hiba.ali@student.edu.pk",
    address: "Sargodha, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "15",
    name: "Faisal Khan",
    fatherName: "Khan Ahmed",
    rollNumber: "SP24-BSSE-015",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03016666666",
    email: "faisal.khan@student.edu.pk",
    address: "Jhang, Pakistan",
    admissionYear: 2022,
  },
  {
    id: "16",
    name: "Rania Abdullah",
    fatherName: "Abdullah Hassan",
    rollNumber: "SP24-BSSE-016",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 1,
    contact: "03217777777",
    email: "rania.abdullah@student.edu.pk",
    address: "Rahim Yar Khan, Pakistan",
    admissionYear: 2024,
  },
  {
    id: "17",
    name: "Samir Ahmed",
    fatherName: "Ahmed Khan",
    rollNumber: "SP24-BSSE-017",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 2,
    contact: "03018888888",
    email: "samir.ahmed@student.edu.pk",
    address: "Kasur, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "18",
    name: "Dina Hassan",
    fatherName: "Hassan Ali",
    rollNumber: "SP24-BSSE-018",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 3,
    contact: "03219999999",
    email: "dina.hassan@student.edu.pk",
    address: "Okara, Pakistan",
    admissionYear: 2023,
  },
  {
    id: "19",
    name: "Youssef Khan",
    fatherName: "Khan Hassan",
    rollNumber: "SP24-BSSE-019",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 4,
    contact: "03010101010",
    email: "youssef.khan@student.edu.pk",
    address: "Sheikhupura, Pakistan",
    admissionYear: 2022,
  },
  {
    id: "20",
    name: "Noor Ibrahim",
    fatherName: "Ibrahim Khan",
    rollNumber: "SP24-BSSE-020",
    department: "Computer Science",
    program: "BS Software Engineering",
    semester: 1,
    contact: "03211010101",
    email: "noor.ibrahim@student.edu.pk",
    address: "Attock, Pakistan",
    admissionYear: 2024,
  },
]

export const initialCourses: course[] = [
  {
    id: "c1",
    code: "CS-301",
    name: "Database Systems",
    credits: 3,
    semester: 4,
    instructor: "Dr. Ahmed Khan",
  },
  {
    id: "c2",
    code: "CS-302",
    name: "Web Development",
    credits: 3,
    semester: 4,
    instructor: "Prof. Fatima Ali",
  },
  {
    id: "c3",
    code: "CS-303",
    name: "Software Engineering",
    credits: 4,
    semester: 4,
    instructor: "Dr. Hassan Ahmed",
  },
  {
    id: "c4",
    code: "CS-304",
    name: "Data Structures",
    credits: 3,
    semester: 3,
    instructor: "Prof. Sarah Khan",
  },
  {
    id: "c5",
    code: "CS-201",
    name: "Programming Languages",
    credits: 3,
    semester: 2,
    instructor: "Dr. Ali Hassan",
  },
  {
    id: "c6",
    code: "CS-202",
    name: "Computer Networks",
    credits: 4,
    semester: 2,
    instructor: "Prof. Noor Ibrahim",
  },
  {
    id: "c7",
    code: "CS-101",
    name: "Introduction to Computer Science",
    credits: 3,
    semester: 1,
    instructor: "Dr. Hassan Khan",
  },
  {
    id: "c8",
    code: "CS-102",
    name: "Discrete Mathematics",
    credits: 4,
    semester: 1,
    instructor: "Prof. Amira Khan",
  },
  {
    id: "c9",
    code: "CS-401",
    name: "Artificial Intelligence",
    credits: 3,
    semester: 4,
    instructor: "Dr. Bilal Ahmed",
  },
  {
    id: "c10",
    code: "CS-402",
    name: "Machine Learning",
    credits: 4,
    semester: 4,
    instructor: "Prof. Layla Hassan",
  },
]

export const initialAttendance: attendance[] = (() => {
  const attendance: attendance[] = []
  let id = 1

  // Generate 30 days of attendance for each student across all courses
  for (let day = 1; day <= 30; day++) {
    for (let studentNum = 1; studentNum <= 20; studentNum++) {
      for (let courseNum = 1; courseNum <= 5; courseNum++) {
        // Vary attendance status with realistic distribution: 75% present, 15% absent, 10% late
        const rand = Math.random()
        let status: "present" | "absent" | "late" = "present"
        if (rand > 0.75) {
          status = rand > 0.9 ? "late" : "absent"
        }

        attendance.push({
          id: `a${id}`,
          studentId: String(studentNum),
          courseId: `c${courseNum}`,
          date: new Date(2024, 10, day).toISOString().split("T")[0], // November 2024
          status,
        })
        id++
      }
    }
  }

  return attendance
})()

import { calculateGradeFromMarks } from "./utils"

export const initialGrades: Grade[] = [
  ...Array.from({ length: 100 }, (_, i) => {
    const marks = Math.floor(Math.random() * 40) + 60
    return {
      id: `g${i + 1}`,
      studentId: String((i % 20) + 1),
      courseId: `c${(i % 10) + 1}`,
      marks,
      grade: calculateGradeFromMarks(marks),
      semester: Math.floor(i / 20) + 1,
    }
  }),
]
