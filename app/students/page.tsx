"use client"

import { useState, useMemo, useEffect } from "react"
import { useStore } from "@/lib/store-context"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { StudentForm } from "@/components/student-form"
import { StudentsTable } from "@/components/students-table"
import { StudentProfileCard } from "@/components/student-profile-card"
import type { Student } from "@/lib/data-store"
import { Plus, Search } from "lucide-react"

export default function StudentsPage() {
  const { students, courses, attendance, addStudent, updateStudent, deleteStudent } = useStore()
  const { user } = useAuth()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<Student | undefined>()
  const [searchQuery, setSearchQuery] = useState("")
  const [viewingProfile, setViewingProfile] = useState<Student | null>(null)

  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [students, searchQuery])

  useEffect(() => {
    // Only admin can manage students
    if (!user) {
      router.push("/login")
    } else if (user.role !== "admin") {
      router.push("/student-dashboard")
    }
  }, [user, router])

  const handleSubmit = (student: Student) => {
    if (selectedStudent) {
      updateStudent(student)
    } else {
      addStudent(student)
    }
    setSelectedStudent(undefined)
    setShowForm(false)
  }

  const handleEdit = (student: Student) => {
    setSelectedStudent(student)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    deleteStudent(id)
  }

  // While redirecting, avoid flashing the page
  if (!user || user.role !== "admin") {
    return null
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name, roll number, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          onClick={() => {
            setSelectedStudent(undefined)
            setShowForm(true)
          }}
          className="gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Student
        </Button>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">All Students ({filteredStudents.length})</h2>
        <StudentsTable
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={setViewingProfile}
        />
      </Card>

      {viewingProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-border p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Student Profile</h2>
              <button
                onClick={() => setViewingProfile(null)}
                className="text-muted-foreground hover:text-foreground text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-6">
              <StudentProfileCard student={viewingProfile} attendance={attendance} courses={courses} />
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <StudentForm
          student={selectedStudent}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false)
            setSelectedStudent(undefined)
          }}
        />
      )}
    </div>
  )
}
