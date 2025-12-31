import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Centralized grade calculation based on marks
// 60+ => C, 70+ => B, 80+ => A, 90+ => A+
export function calculateGradeFromMarks(marks: number): string {
  if (marks >= 90) return "A+"
  if (marks >= 80) return "A"
  if (marks >= 70) return "B"
  if (marks >= 60) return "C"
  return "F"
}
