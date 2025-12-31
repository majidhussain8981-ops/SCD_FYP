"use client"

import { useState, useMemo } from "react"
import { useStore } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { CourseForm } from "@/components/course-form"
import { CoursesTable } from "@/components/courses-table"
import type { Course } from "@/lib/data-store"
import { Plus, Search } from "lucide-react"

export default function CoursesPage() {
  const { courses, addCourse, updateCourse, deleteCourse } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | undefined>()
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCourses = useMemo(() => {
    return courses.filter(
      (course) =>
        course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [courses, searchQuery])

  const handleSubmit = (course: Course) => {
    if (selectedCourse) {
      updateCourse(course)
    } else {
      addCourse(course)
    }
    setSelectedCourse(undefined)
    setShowForm(false)
  }

  const handleEdit = (course: Course) => {
    setSelectedCourse(course)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    deleteCourse(id)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by code, name, or instructor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          onClick={() => {
            setSelectedCourse(undefined)
            setShowForm(true)
          }}
          className="gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </Button>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">All Courses ({filteredCourses.length})</h2>
        <CoursesTable courses={filteredCourses} onEdit={handleEdit} onDelete={handleDelete} />
      </Card>

      {showForm && (
        <CourseForm
          course={selectedCourse}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false)
            setSelectedCourse(undefined)
          }}
        />
      )}
    </div>
  )
}
