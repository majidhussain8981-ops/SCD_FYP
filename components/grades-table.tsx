"use client"

import type { Grade, Student, Course } from "@/lib/data-store"
import { calculateGradeFromMarks } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface GradesTableProps {
  grades: Grade[]
  students: Student[]
  courses: Course[]
  // When these are omitted, the table becomes read-only (no actions column).
  onEdit?: (grade: Grade) => void
  onDelete?: (id: string) => void
}

export function GradesTable({ grades, students, courses, onEdit, onDelete }: GradesTableProps) {
  const getStudentName = (id: string) => students.find((s) => s.id === id)?.name || "Unknown"
  const getCourseName = (id: string) => {
    const course = courses.find((c) => c.id === id)
    return course ? `${course.code}` : "Unknown"
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
      case "A":
        return "text-green-700 bg-green-100"
      case "B+":
      case "B":
        return "text-blue-700 bg-blue-100"
      case "C+":
      case "C":
        return "text-yellow-700 bg-yellow-100"
      case "D":
        return "text-orange-700 bg-orange-100"
      case "F":
        return "text-red-700 bg-red-100"
      default:
        return "text-gray-700 bg-gray-100"
    }
  }

  const isReadOnly = !onEdit && !onDelete

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Course</TableHead>
            <TableHead>Marks</TableHead>
            <TableHead>Grade</TableHead>
            <TableHead>Semester</TableHead>
            {!isReadOnly && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {grades.map((g) => (
            <TableRow key={g.id}>
              <TableCell className="font-medium">{getStudentName(g.studentId)}</TableCell>
              <TableCell>{getCourseName(g.courseId)}</TableCell>
              <TableCell>{g.marks}/100</TableCell>
              <TableCell>
                {/*
                  Always derive displayed grade from marks so that old/random grade
                  values in the data store don't affect the UI.
                */}
                {(() => {
                  const computedGrade = calculateGradeFromMarks(g.marks)
                  return (
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(computedGrade)}`}>
                      {computedGrade}
                    </span>
                  )
                })()}
              </TableCell>
              <TableCell>{g.semester}</TableCell>
              {!isReadOnly && (
                <TableCell className="text-right space-x-2">
                  {onEdit && (
                    <Button variant="outline" size="sm" onClick={() => onEdit(g)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this grade?")) {
                          onDelete(g.id)
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
