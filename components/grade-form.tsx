"use client"

import type React from "react"

import { useState } from "react"
import type { Grade } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"
import { useStore } from "@/lib/store-context"
import { calculateGradeFromMarks } from "@/lib/utils"

interface GradeFormProps {
  grade?: Grade
  onSubmit: (grade: Grade) => void
  onClose: () => void
}

export function GradeForm({ grade, onSubmit, onClose }: GradeFormProps) {
  const { students, courses } = useStore()
  const [formData, setFormData] = useState<Grade>(
    grade || {
      id: Date.now().toString(),
      studentId: "",
      courseId: "",
      marks: 0,
      grade: "F",
      semester: 1,
    },
  )

  const handleMarksChange = (value: number) => {
    // Allow the field to show the raw value but prevent invalid submissions later.
    setFormData({
      ...formData,
      marks: value,
      grade: calculateGradeFromMarks(value),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.studentId || !formData.courseId) {
      alert("Please fill in all required fields")
      return
    }

    // Hard validation for marks range and visual hint for > 100
    if (formData.marks < 0) {
      alert("Marks cannot be less than 0")
      return
    }
    if (formData.marks > 100) {
      alert("Marks cannot be greater than 100")
      return
    }
    onSubmit(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{grade ? "Edit Grade" : "Add Grade"}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="student">Student *</Label>
            <Select
              value={formData.studentId}
              onValueChange={(value) => setFormData({ ...formData, studentId: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select student" />
              </SelectTrigger>
              <SelectContent>
                {students.map((student) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name} ({student.rollNumber})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="course">Course *</Label>
            <Select value={formData.courseId} onValueChange={(value) => setFormData({ ...formData, courseId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="marks">Marks (0-100) *</Label>
            <Input
              id="marks"
              type="number"
              min="0"
              max="100"
              value={formData.marks}
              onChange={(e) => handleMarksChange(Number.parseInt(e.target.value) || 0)}
            />
            {formData.marks > 100 && (
              <p className="text-xs text-red-600 mt-1">
                Marks above 100 are not allowed. Please enter a value between 0 and 100.
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="semester">Semester</Label>
            <Select
              value={formData.semester.toString()}
              onValueChange={(value) => setFormData({ ...formData, semester: Number.parseInt(value) })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <SelectItem key={sem} value={sem.toString()}>
                    {sem}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              Grade: <span className="font-bold text-foreground text-lg">{formData.grade}</span>
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Save Grade
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
