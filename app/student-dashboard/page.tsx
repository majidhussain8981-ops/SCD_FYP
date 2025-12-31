"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store-context"
import { Card } from "@/components/ui/card"
import { BarChart3, BookOpen, Calendar, TrendingUp, User, Mail, Phone } from "lucide-react"
import { calculateGradeFromMarks } from "@/lib/utils"

export default function StudentDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const { students, courses, attendance, grades } = useStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && (!user || user.role !== "student")) {
      router.push("/login")
    }
  }, [user, router, mounted])

  if (!mounted) return null
  if (!user || user.role !== "student") {
    return null
  }

  const student = students.find((s) => s.id === user.studentId)

  if (!student) {
    return (
      <div className="p-8">
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">Student information not found</p>
        </Card>
      </div>
    )
  }

  const studentAttendance = attendance.filter((a) => a.studentId === user.studentId)
  const studentGrades = grades.filter((g) => g.studentId === user.studentId)
  const studentCourses = courses.filter((c) => c.semester === student.semester)

  const attendancePercentage =
    studentAttendance.length > 0
      ? Math.round((studentAttendance.filter((a) => a.status === "present").length / studentAttendance.length) * 100)
      : 0

  const avgMarks =
    studentGrades.length > 0 ? Math.round(studentGrades.reduce((sum, g) => sum + g.marks, 0) / studentGrades.length) : 0

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Welcome, {student.name}!</h1>
        <p className="text-muted-foreground">
          {student.rollNumber} • {student.program} • Semester {student.semester}
        </p>
      </div>

      {/* Student Info Card */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-600 text-white">
              <User className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Your Profile</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-600">Email Address</p>
              <div className="flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4 text-blue-600" />
                <p className="font-medium text-slate-900">{student.email}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-600">Contact Number</p>
              <div className="flex items-center gap-2 mt-1">
                <Phone className="w-4 h-4 text-blue-600" />
                <p className="font-medium text-slate-900">{student.contact}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-600">Father's Name</p>
              <p className="font-medium text-slate-900 mt-1">{student.fatherName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Address</p>
              <p className="font-medium text-slate-900 mt-1">{student.address}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Attendance Rate</p>
              <p className="text-3xl font-bold mt-2">{attendancePercentage}%</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Courses</p>
              <p className="text-3xl font-bold mt-2">{studentCourses.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Average Marks</p>
              <p className="text-3xl font-bold mt-2">{avgMarks}</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Grades Received</p>
              <p className="text-3xl font-bold mt-2">{studentGrades.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Current Courses */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Current Courses - Semester {student.semester}</h2>
        <div className="space-y-3">
          {studentCourses.map((course) => (
            <div key={course.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">{course.name}</p>
                <p className="text-sm text-muted-foreground">
                  {course.code} • {course.credits} Credits
                </p>
              </div>
              <span className="text-sm font-medium text-primary">Instructor: {course.instructor}</span>
            </div>
          ))}
          {studentCourses.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No courses assigned for this semester</p>
          )}
        </div>
      </Card>

      {/* My Attendance */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">My Attendance ({studentAttendance.length})</h2>
        <div className="space-y-3">
          {studentAttendance.slice(-5).map((record) => {
            const course = courses.find((c) => c.id === record.courseId)
            return (
              <div key={record.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">{course?.name}</p>
                  <p className="text-sm text-muted-foreground">{record.date}</p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full font-medium text-sm ${
                    record.status === "present"
                      ? "bg-green-100 text-green-700"
                      : record.status === "late"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </div>
              </div>
            )
          })}
          {studentAttendance.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No attendance records yet</p>
          )}
        </div>

        {/* Attendance Breakdown Stats */}
        <div className="mt-6 pt-6 border-t grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Present</p>
            <p className="text-2xl font-bold text-green-600">
              {studentAttendance.filter((a) => a.status === "present").length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Late</p>
            <p className="text-2xl font-bold text-yellow-600">
              {studentAttendance.filter((a) => a.status === "late").length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Absent</p>
            <p className="text-2xl font-bold text-red-600">
              {studentAttendance.filter((a) => a.status === "absent").length}
            </p>
          </div>
        </div>
      </Card>

      {/* My Grades */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">My Grades</h2>
        <div className="space-y-3">
          {studentGrades.slice(-5).map((grade) => {
            const course = courses.find((c) => c.id === grade.courseId)
            return (
              <div key={grade.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">{course?.name}</p>
                  <p className="text-sm text-muted-foreground">Semester {grade.semester}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{grade.marks}/100</p>
                  <p className="text-sm text-primary font-medium">
                    {calculateGradeFromMarks(grade.marks)}
                  </p>
                </div>
              </div>
            )
          })}
          {studentGrades.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No grades available yet</p>
          )}
        </div>
      </Card>
    </div>
  )
}
