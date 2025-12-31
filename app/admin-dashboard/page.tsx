"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Calendar, BarChart3, AlertCircle } from "lucide-react"
import { StudentProfileCard } from "@/components/student-profile-card"
import type { Student } from "@/lib/data-store"

export default function AdminDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const { students, courses, attendance, grades } = useStore()
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  if (!user || user.role !== "admin") {
    return null
  }

  const studentAttendanceMap = new Map<string, { present: number; absent: number; late: number }>()
  attendance.forEach((a) => {
    if (!studentAttendanceMap.has(a.studentId)) {
      studentAttendanceMap.set(a.studentId, { present: 0, absent: 0, late: 0 })
    }
    const stats = studentAttendanceMap.get(a.studentId)!
    if (a.status === "present") stats.present++
    else if (a.status === "absent") stats.absent++
    else stats.late++
  })

  const lowAttendanceStudents = Array.from(studentAttendanceMap.entries())
    .map(([studentId, stats]) => {
      const total = stats.present + stats.absent + stats.late
      const percentage = (stats.present / total) * 100
      return { studentId, percentage }
    })
    .filter((s) => s.percentage < 75)
    .sort((a, b) => a.percentage - b.percentage)

  const stats = [
    { label: "Total Students", value: students.length, icon: Users, color: "text-blue-600", bgColor: "bg-blue-50" },
    { label: "Total Courses", value: courses.length, icon: BookOpen, color: "text-green-600", bgColor: "bg-green-50" },
    {
      label: "Attendance Records",
      value: attendance.length,
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Grade Records",
      value: grades.length,
      icon: BarChart3,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Administrator: {user.name}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Admin Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button className="w-full" onClick={() => router.push("/students")}>
            Manage Students
          </Button>
          <Button className="w-full" onClick={() => router.push("/courses")}>
            Manage Courses
          </Button>
          <Button className="w-full" onClick={() => router.push("/attendance")}>
            Manage Attendance
          </Button>
          <Button className="w-full" onClick={() => router.push("/results")}>
            Manage Grades
          </Button>
        </div>
      </Card>

      {/* Low Attendance Alert */}
      {lowAttendanceStudents.length > 0 && (
        <Card className="p-6 border-l-4 border-l-destructive">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-3">Low Attendance Alert</h3>
              <div className="space-y-2">
                {lowAttendanceStudents.slice(0, 5).map(({ studentId, percentage }) => {
                  const student = students.find((s) => s.id === studentId)
                  return (
                    <div key={studentId} className="flex items-center justify-between p-2 bg-muted rounded">
                      <div>
                        <p className="font-medium">{student?.name}</p>
                        <p className="text-sm text-muted-foreground">{student?.rollNumber}</p>
                      </div>
                      <span className="text-sm font-bold text-destructive">{percentage.toFixed(1)}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Card>
      )}

      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Student Profile</h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-muted-foreground hover:text-foreground text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-6">
              <StudentProfileCard student={selectedStudent} attendance={attendance} courses={courses} />
            </div>
          </div>
        </div>
      )}

      {/* Student List with Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Student Overview</h2>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {students.map((student) => {
            const studentStats = studentAttendanceMap.get(student.id)
            const attendancePercentage = studentStats
              ? Math.round(
                  (studentStats.present / (studentStats.present + studentStats.absent + studentStats.late)) * 100,
                )
              : 0
            const studentGrades = grades.filter((g) => g.studentId === student.id)
            const avgMarks =
              studentGrades.length > 0
                ? Math.round(studentGrades.reduce((sum, g) => sum + g.marks, 0) / studentGrades.length)
                : 0

            return (
              <div key={student.id} className="p-4 bg-muted rounded-lg hover:bg-muted/80 cursor-pointer transition">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                  </div>
                  <div className="flex gap-4 text-sm font-medium">
                    <span>Attendance: {attendancePercentage}%</span>
                    <span>Avg Marks: {avgMarks}</span>
                  </div>
                  <Button size="sm" onClick={() => setSelectedStudent(student)}>
                    View Profile
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
