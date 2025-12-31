"use client"

import type { Attendance, Student, Course } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface AttendanceTableProps {
  attendance: Attendance[]
  students: Student[]
  courses: Course[]
  onDelete: (id: string) => void
  isStudent?: boolean
}

export function AttendanceTable({ attendance, students, courses, onDelete, isStudent = false }: AttendanceTableProps) {
  const getStudentName = (id: string) => students.find((s) => s.id === id)?.name || "Unknown"
  const getCourseName = (id: string) => {
    const course = courses.find((c) => c.id === id)
    return course ? `${course.code} - ${course.name}` : "Unknown"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800"
      case "absent":
        return "bg-red-100 text-red-800"
      case "late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {!isStudent && <TableHead>Student</TableHead>}
            <TableHead>Course</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            {!isStudent && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {attendance.map((record) => (
            <TableRow key={record.id}>
              {!isStudent && <TableCell className="font-medium">{getStudentName(record.studentId)}</TableCell>}
              <TableCell>{getCourseName(record.courseId)}</TableCell>
              <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
              <TableCell>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(record.status)}`}>
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </span>
              </TableCell>
              {!isStudent && (
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this attendance record?")) {
                        onDelete(record.id)
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
