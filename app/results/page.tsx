"use client"

import { useState, useMemo, useEffect } from "react"
import { useStore } from "@/lib/store-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { GradeForm } from "@/components/grade-form"
import { GradesTable } from "@/components/grades-table"
import { ResultCard } from "@/components/result-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"

export default function ResultsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { grades, addGrade, updateGrade, deleteGrade, students, courses } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [selectedGrade, setSelectedGrade] = useState(undefined)
  const [selectedStudent, setSelectedStudent] = useState("all")

  const isAdmin = user?.role === "admin"
  const studentId = user?.studentId
  const defaultStudent = isAdmin ? "all" : studentId

  const filteredGrades = useMemo(() => {
    if (isAdmin) {
      if (selectedStudent === "all") return grades
      return grades.filter((g) => g.studentId === selectedStudent)
    } else {
      return grades.filter((g) => g.studentId === studentId)
    }
  }, [grades, selectedStudent, isAdmin, studentId])

  const studentGrades = (sid: string) => {
    return grades.filter((g) => g.studentId === sid)
  }

  const handleSubmit = (grade: any) => {
    if (selectedGrade) {
      updateGrade(grade)
    } else {
      addGrade(grade)
    }
    setSelectedGrade(undefined)
    setShowForm(false)
  }

  const handleEdit = (grade: any) => {
    setSelectedGrade(grade)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    deleteGrade(id)
  }

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  if (!user) {
    return null
  }

  return (
    <div className="p-8 space-y-6">
      {isAdmin ? (
        <Tabs defaultValue="all-grades" className="w-full">
          <TabsList>
            <TabsTrigger value="all-grades">All Grades</TabsTrigger>
            <TabsTrigger value="result-cards">Result Cards</TabsTrigger>
          </TabsList>

          <TabsContent value="all-grades" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-end justify-between">
              <div>
                <label className="text-sm font-medium mb-2 block">Filter by Student</label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger className="w-full md:w-64">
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
              <Button
                onClick={() => {
                  setSelectedGrade(undefined)
                  setShowForm(true)
                }}
                className="gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Grade
              </Button>
            </div>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Grade Records ({filteredGrades.length})</h2>
              <GradesTable
                grades={filteredGrades}
                students={students}
                courses={courses}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Card>
          </TabsContent>

          <TabsContent value="result-cards" className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Student</label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger className="w-full md:w-64">
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedStudent !== "all" && (
              <>
                {students
                  .filter((s) => s.id === selectedStudent)
                  .map((student) => (
                    <ResultCard
                      key={student.id}
                      student={student}
                      studentGrades={studentGrades(student.id)}
                      courses={courses}
                    />
                  ))}
              </>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">My Grades</h1>
            <p className="text-muted-foreground mt-2">View your course grades and performance</p>
          </div>

          <Tabs defaultValue="grades" className="w-full">
            <TabsList>
              <TabsTrigger value="grades">Grade Records</TabsTrigger>
              <TabsTrigger value="result">Result Card</TabsTrigger>
            </TabsList>

            <TabsContent value="grades" className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Your Grades ({filteredGrades.length})</h2>
                <GradesTable
                  grades={filteredGrades}
                  students={students}
                  courses={courses}
                  // Students can only view, not edit/delete their grades
                />
              </Card>
            </TabsContent>

            <TabsContent value="result" className="space-y-6">
              {students
                .filter((s) => s.id === studentId)
                .map((student) => (
                  <ResultCard
                    key={student.id}
                    student={student}
                    studentGrades={studentGrades(student.id)}
                    courses={courses}
                  />
                ))}
            </TabsContent>
          </Tabs>
        </div>
      )}

      {showForm && (
        <GradeForm
          grade={selectedGrade}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false)
            setSelectedGrade(undefined)
          }}
        />
      )}
    </div>
  )
}
