"use client"

import type { Grade, Student, Course } from "@/lib/data-store"
import { Card } from "@/components/ui/card"
import { calculateGradeFromMarks } from "@/lib/utils"

interface ResultCardProps {
  student: Student
  studentGrades: Grade[]
  courses: Course[]
}

export function ResultCard({ student, studentGrades, courses }: ResultCardProps) {
  const totalMarks = studentGrades.reduce((sum, g) => sum + g.marks, 0)
  const averageMarks = studentGrades.length > 0 ? (totalMarks / studentGrades.length).toFixed(2) : 0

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

  const getCourseName = (id: string) => {
    const course = courses.find((c) => c.id === id)
    return course ? `${course.code} - ${course.name}` : "Unknown"
  }

  return (
    <Card className="p-6 mb-6">
      <div className="mb-6 pb-6 border-b border-border">
        <h3 className="text-2xl font-bold">{student.name}</h3>
        <p className="text-muted-foreground">{student.rollNumber}</p>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Department</p>
            <p className="font-semibold">{student.department}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Program</p>
            <p className="font-semibold">{student.program}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current Semester</p>
            <p className="font-semibold">{student.semester}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-semibold text-sm">{student.email}</p>
          </div>
        </div>
      </div>

      {studentGrades.length > 0 ? (
        <>
          <div className="mb-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Subjects</p>
                <p className="text-2xl font-bold">{studentGrades.length}</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Average Marks</p>
                <p className="text-2xl font-bold">{averageMarks}</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Marks</p>
                <p className="text-2xl font-bold">{totalMarks}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-3">Detailed Results</h4>
            <div className="space-y-3">
              {studentGrades.map((grade) => (
                <div key={grade.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{getCourseName(grade.courseId)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">{grade.marks}/100</span>
                    {(() => {
                      const computedGrade = calculateGradeFromMarks(grade.marks)
                      return (
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${getGradeColor(computedGrade)}`}>
                          {computedGrade}
                        </span>
                      )
                    })()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <p className="text-center text-muted-foreground py-4">No grades recorded yet</p>
      )}
    </Card>
  )
}
