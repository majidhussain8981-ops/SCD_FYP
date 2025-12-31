"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Users, BookOpen, Calendar, BarChart3, Home, Info, LogOut, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  // Don't show sidebar on login page
  if (!user || pathname === "/login") {
    return null
  }

  const adminNavItems = [
    { href: "/admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/students", label: "Students", icon: Users },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/attendance", label: "Attendance", icon: Calendar },
    { href: "/results", label: "Results", icon: BarChart3 },
    { href: "/about", label: "About", icon: Info },
  ]

  const studentNavItems = [
    { href: "/student-dashboard", label: "My Dashboard", icon: Home },
    { href: "/attendance", label: "My Attendance", icon: Calendar },
    { href: "/results", label: "My Grades", icon: BarChart3 },
    { href: "/about", label: "About", icon: Info },
  ]

  const navItems = user.role === "admin" ? adminNavItems : studentNavItems

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border min-h-screen flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">SIMS</h1>
        <p className="text-xs text-sidebar-foreground opacity-60">
          {user.role === "admin" ? "Admin Portal" : "Student Portal"}
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-3">
        <div className="text-xs">
          <p className="text-sidebar-foreground opacity-60">Logged in as</p>
          <p className="font-medium truncate">{user.name}</p>
          <p className="text-sidebar-foreground opacity-60 capitalize">{user.role}</p>
        </div>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent"
          size="sm"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </aside>
  )
}
