"use client"

import type { Student } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2, Eye } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface StudentsTableProps {
  students: Student[]
  onEdit: (student: Student) => void
  onDelete: (id: string) => void
  onView?: (student: Student) => void
}

export function StudentsTable({ students, onEdit, onDelete, onView }: StudentsTableProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Roll Number</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{student.name}</TableCell>
              <TableCell>{student.rollNumber}</TableCell>
              <TableCell className="text-sm">{student.email}</TableCell>
              <TableCell>{student.semester}</TableCell>
              <TableCell>{student.contact}</TableCell>
              <TableCell className="text-right space-x-2">
                {onView && (
                  <Button variant="outline" size="sm" onClick={() => onView(student)}>
                    <Eye className="w-4 h-4" />
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => onEdit(student)}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this student?")) {
                      onDelete(student.id)
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
