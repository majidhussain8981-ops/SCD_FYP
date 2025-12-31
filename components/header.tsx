"use client"

import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export function Header() {
  const pathname = usePathname()
  const { user } = useAuth()

  // Don't show header on login page
  if (!user || pathname === "/login") {
    return null
  }

  const adminTitles: Record<string, string> = {
    "/admin-dashboard": "Admin Dashboard",
    "/students": "Student Management",
    "/courses": "Course Management",
    "/attendance": "Attendance Tracking",
    "/results": "Results & Grades",
    "/about": "About Project",
  }

  const studentTitles: Record<string, string> = {
    "/student-dashboard": "My Dashboard",
    "/attendance": "My Attendance",
    "/results": "My Grades",
    "/about": "About Project",
  }

  const titles = user.role === "admin" ? adminTitles : studentTitles
  const title = titles[pathname] || "SIMS"

  return (
    <header className="bg-card border-b border-border">
      <div className="px-8 py-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-lg capitalize">
          {user.role} Account
        </span>
      </div>
    </header>
  )
}
