export interface user {
  id: string
  name: string
  email: string
  password: string // In production, use hashed passwords
  role: "student" | "admin"
  studentId?: string // If role is student, reference to student ID
}

export interface admin {
  id: string
  name: string
  email: string
  position: string
  department: string
  contact: string
}

// Admin users - 5 admins
export const initialAdmins: admin[] = [
  {
    id: "admin1",
    name: "Dr. Muhammad Hassan",
    email: "m.hassan@edu.pk",
    position: "System Administrator",
    department: "IT Management",
    contact: "03001111111",
  },
  {
    id: "admin2",
    name: "Prof. Ayesha Khan",
    email: "ayesha.khan@edu.pk",
    position: "Academic Administrator",
    department: "Academic Affairs",
    contact: "03002222222",
  },
  {
    id: "admin3",
    name: "Dr. Bilal Ahmed",
    email: "bilal.ahmed@edu.pk",
    position: "Database Administrator",
    department: "IT Department",
    contact: "03003333333",
  },
  {
    id: "admin4",
    name: "Mrs. Hina Ali",
    email: "hina.ali@edu.pk",
    position: "Student Services Manager",
    department: "Student Affairs",
    contact: "03004444444",
  },
  {
    id: "admin5",
    name: "Mr. Rashid Khan",
    email: "rashid.khan@edu.pk",
    position: "Finance Administrator",
    department: "Finance",
    contact: "03005555555",
  },
]

// User accounts for authentication
export const initialUsers: user[] = [
  // Admin users
  {
    id: "u1",
    name: "Dr. Muhammad Hassan",
    email: "m.hassan@edu.pk",
    password: "admin123",
    role: "admin",
  },
  {
    id: "u2",
    name: "Prof. Ayesha Khan",
    email: "ayesha.khan@edu.pk",
    password: "admin123",
    role: "admin",
  },
  {
    id: "u3",
    name: "Dr. Bilal Ahmed",
    email: "bilal.ahmed@edu.pk",
    password: "admin123",
    role: "admin",
  },
  {
    id: "u4",
    name: "Mrs. Hina Ali",
    email: "hina.ali@edu.pk",
    password: "admin123",
    role: "admin",
  },
  {
    id: "u5",
    name: "Mr. Rashid Khan",
    email: "rashid.khan@edu.pk",
    password: "admin123",
    role: "admin",
  },
  // Student users
  {
    id: "u6",
    name: "Ali Ahmed",
    email: "ali.ahmed@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "1",
  },
  {
    id: "u7",
    name: "Fatima Hassan",
    email: "fatima.hassan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "2",
  },
  {
    id: "u8",
    name: "Muhammad Usman",
    email: "muhammad.usman@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "3",
  },
  {
    id: "u9",
    name: "Sara Ibrahim",
    email: "sara.ibrahim@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "4",
  },
  {
    id: "u10",
    name: "Hassan Ali",
    email: "hassan.ali@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "5",
  },
  {
    id: "u11",
    name: "Amina Khan",
    email: "amina.khan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "6",
  },
  {
    id: "u12",
    name: "Omar Farooq",
    email: "omar.farooq@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "7",
  },
  {
    id: "u13",
    name: "Zainab Malik",
    email: "zainab.malik@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "8",
  },
  {
    id: "u14",
    name: "Karim Abdullah",
    email: "karim.abdullah@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "9",
  },
  {
    id: "u15",
    name: "Nida Hussain",
    email: "nida.hussain@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "10",
  },
  {
    id: "u16",
    name: "Adnan Khan",
    email: "adnan.khan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "11",
  },
  {
    id: "u17",
    name: "Layla Ahmed",
    email: "layla.ahmed@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "12",
  },
  {
    id: "u18",
    name: "Tariq Hassan",
    email: "tariq.hassan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "13",
  },
  {
    id: "u19",
    name: "Hiba Ali",
    email: "hiba.ali@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "14",
  },
  {
    id: "u20",
    name: "Faisal Khan",
    email: "faisal.khan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "15",
  },
  {
    id: "u21",
    name: "Rania Abdullah",
    email: "rania.abdullah@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "16",
  },
  {
    id: "u22",
    name: "Samir Ahmed",
    email: "samir.ahmed@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "17",
  },
  {
    id: "u23",
    name: "Dina Hassan",
    email: "dina.hassan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "18",
  },
  {
    id: "u24",
    name: "Youssef Khan",
    email: "youssef.khan@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "19",
  },
  {
    id: "u25",
    name: "Noor Ibrahim",
    email: "noor.ibrahim@student.edu.pk",
    password: "student123",
    role: "student",
    studentId: "20",
  },
]
