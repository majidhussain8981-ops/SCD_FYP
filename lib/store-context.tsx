"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import {
  type student,
  type course,
  type attendance,
  type Grade,
  initialStudents,
  initialCourses,
  initialAttendance,
  initialGrades,
} from "./data-store"

interface StoreContextType {
  students: student[]
  courses: course[]
  attendance: attendance[]
  grades: Grade[]
  addStudent: (student: student) => void
  updateStudent: (student: student) => void
  deleteStudent: (id: string) => void
  addCourse: (course: course) => void
  updateCourse: (course: course) => void
  deleteCourse: (id: string) => void
  addAttendance: (record: attendance) => void
  deleteAttendance: (id: string) => void
  addGrade: (grade: Grade) => void
  updateGrade: (grade: Grade) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<student[]>(initialStudents)
  const [courses, setCourses] = useState<course[]>(initialCourses)
  const [attendance, setAttendance] = useState<attendance[]>(initialAttendance)
  const [grades, setGrades] = useState<Grade[]>(initialGrades)

  const addStudent = useCallback((student: student) => {
    setStudents((prev) => [...prev, student])
  }, [])

  const updateStudent = useCallback((student: student) => {
    setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)))
  }, [])

  const deleteStudent = useCallback((id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const addCourse = useCallback((course: course) => {
    setCourses((prev) => [...prev, course])
  }, [])

  const updateCourse = useCallback((course: course) => {
    setCourses((prev) => prev.map((c) => (c.id === course.id ? course : c)))
  }, [])

  const deleteCourse = useCallback((id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const addAttendance = useCallback((record: attendance) => {
    setAttendance((prev) => [...prev, record])
  }, [])

  const deleteAttendance = useCallback((id: string) => {
    setAttendance((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const addGrade = useCallback((grade: Grade) => {
    setGrades((prev) => [...prev, grade])
  }, [])

  const updateGrade = useCallback((grade: Grade) => {
    setGrades((prev) => prev.map((g) => (g.id === grade.id ? grade : g)))
  }, [])

  return (
    <StoreContext.Provider
      value={{
        students,
        courses,
        attendance,
        grades,
        addStudent,
        updateStudent,
        deleteStudent,
        addCourse,
        updateCourse,
        deleteCourse,
        addAttendance,
        deleteAttendance,
        addGrade,
        updateGrade,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within StoreProvider")
  }
  return context
}
