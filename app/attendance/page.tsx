"use client"

import { useState, useMemo } from "react"
import { useStore } from "@/lib/store-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AttendanceForm } from "@/components/attendance-form"
import { AttendanceTable } from "@/components/attendance-table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, AlertCircle } from "lucide-react"

export default function AttendancePage() {
  const { user } = useAuth()
  const router = useRouter()
  const { attendance, addAttendance, deleteAttendance, students, courses } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [filterStudent, setFilterStudent] = useState("all")
  const [filterCourse, setFilterCourse] = useState("all")

  const filteredAttendance = useMemo(() => {
    let records = attendance

    // If student, only show their own attendance
    if (user && user.role === "student") {
      records = records.filter((record) => record.studentId === user.studentId)
    } else {
      // If admin, apply filters
      if (filterStudent !== "all") {
        records = records.filter((record) => record.studentId === filterStudent)
      }
      if (filterCourse !== "all") {
        records = records.filter((record) => record.courseId === filterCourse)
      }
    }

    return records
  }, [attendance, filterStudent, filterCourse, user])

  const groupedAttendance = useMemo(() => {
    const grouped: Record<string, typeof filteredAttendance> = {}

    filteredAttendance.forEach((record) => {
      if (!grouped[record.courseId]) {
        grouped[record.courseId] = []
      }
      grouped[record.courseId].push(record)
    })

    return grouped
  }, [filteredAttendance])

  const getAttendanceStats = (records: typeof filteredAttendance) => {
    const total = records.length
    const present = records.filter((r) => r.status === "present").length
    const absent = records.filter((r) => r.status === "absent").length
    const late = records.filter((r) => r.status === "late").length
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0

    return { total, present, absent, late, percentage }
  }

  const getCourseName = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId)
    return course ? `${course.code} - ${course.name}` : "Unknown Course"
  }

  if (!user) {
    return (
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-4 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-yellow-900">Access Denied</h3>
            <p className="text-sm text-yellow-800">Please log in to view attendance records.</p>
          </div>
        </div>
      </div>
    )
  }

  const handleSubmit = (record: any) => {
    addAttendance(record)
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    deleteAttendance(id)
  }

  return (
    <div className="p-8 space-y-6">
      {user.role === "admin" && (
        <div className="flex flex-col md:flex-row gap-4 items-end justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 max-w-md">
            <div>
              <label className="text-sm font-medium mb-2 block">Filter by Student</label>
              <Select value={filterStudent} onValueChange={setFilterStudent}>
                <SelectTrigger>
                  <SelectValue placeholder="All students" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Students</SelectItem>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Filter by Course</label>
              <Select value={filterCourse} onValueChange={setFilterCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="All courses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  {courses.map((course) => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.code} - {course.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-5 h-5" />
            Mark Attendance
          </Button>
        </div>
      )}

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">
          {user.role === "admin" ? "Attendance Records" : "My Attendance"} ({filteredAttendance.length})
        </h2>

        {Object.entries(groupedAttendance).map(([courseId, records]) => {
          const stats = getAttendanceStats(records)
          const courseName = getCourseName(courseId)

          return (
            <Card key={courseId} className="p-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{courseName}</h3>
                  <p className="text-sm text-muted-foreground">Total Records: {stats.total}</p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Present</p>
                    <p className="text-xl font-bold text-green-600">{stats.present}</p>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Absent</p>
                    <p className="text-xl font-bold text-red-600">{stats.absent}</p>
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Late</p>
                    <p className="text-xl font-bold text-yellow-600">{stats.late}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Percentage</p>
                    <p className="text-xl font-bold text-blue-600">{stats.percentage}%</p>
                  </div>
                </div>
              </div>

              <AttendanceTable
                attendance={records}
                students={students}
                courses={courses}
                onDelete={handleDelete}
                isStudent={user.role === "student"}
              />
            </Card>
          )
        })}

        {filteredAttendance.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No attendance records found.</p>
          </Card>
        )}
      </div>

      {showForm && <AttendanceForm onSubmit={handleSubmit} onClose={() => setShowForm(false)} />}
    </div>
  )
}
