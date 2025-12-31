"use client"

import { Card } from "@/components/ui/card"
import { User, Mail, Phone, MapPin } from "lucide-react"
import type { Student, Attendance } from "@/lib/data-store"

interface StudentProfileCardProps {
  student: Student
  attendance: Attendance[]
  courses: any[]
}

export function StudentProfileCard({ student, attendance, courses }: StudentProfileCardProps) {
  const studentAttendance = attendance.filter((a) => a.studentId === student.id)
  const presentCount = studentAttendance.filter((a) => a.status === "present").length
  const lateCount = studentAttendance.filter((a) => a.status === "late").length
  const absentCount = studentAttendance.filter((a) => a.status === "absent").length
  const attendancePercentage =
    studentAttendance.length > 0 ? Math.round((presentCount / studentAttendance.length) * 100) : 0

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-600 text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{student.name}</h2>
              <p className="text-sm text-slate-600">{student.rollNumber}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-slate-600">Email Address</p>
            <div className="flex items-center gap-2 mt-1">
              <Mail className="w-4 h-4 text-blue-600" />
              <p className="font-medium text-slate-900">{student.email}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-600">Contact Number</p>
            <div className="flex items-center gap-2 mt-1">
              <Phone className="w-4 h-4 text-blue-600" />
              <p className="font-medium text-slate-900">{student.contact}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-600">Father's Name</p>
            <p className="font-medium text-slate-900 mt-1">{student.fatherName}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Address</p>
            <div className="flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4 text-blue-600" />
              <p className="font-medium text-slate-900">{student.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-blue-200">
          <p className="text-sm font-semibold text-slate-700 mb-3">Attendance Summary</p>
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 text-center border border-blue-100">
              <p className="text-xs text-slate-600">Total Records</p>
              <p className="text-lg font-bold text-slate-900">{studentAttendance.length}</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-green-100">
              <p className="text-xs text-slate-600">Present</p>
              <p className="text-lg font-bold text-green-600">{presentCount}</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-yellow-100">
              <p className="text-xs text-slate-600">Late</p>
              <p className="text-lg font-bold text-yellow-600">{lateCount}</p>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border border-red-100">
              <p className="text-xs text-slate-600">Absent</p>
              <p className="text-lg font-bold text-red-600">{absentCount}</p>
            </div>
          </div>
          <div className="mt-3 bg-white rounded-lg p-3 text-center border border-blue-100">
            <p className="text-xs text-slate-600">Attendance Rate</p>
            <p className="text-2xl font-bold text-blue-600">{attendancePercentage}%</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
