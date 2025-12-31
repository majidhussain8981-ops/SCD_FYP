"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AlertCircle, BookOpen, Mail } from "lucide-react"
import { initialUsers } from "@/lib/auth-data-store"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { login, user } = useAuth()

  useEffect(() => {
    if (user) {
      router.push(user.role === "admin" ? "/admin-dashboard" : "/student-dashboard")
    }
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    if (!email || !password) {
      setError("Please fill in all fields")
      setIsLoading(false)
      return
    }

    const success = login(email, password)
    if (!success) {
      setError("Invalid email or password. Student/Admin login not found.")
    }
    setIsLoading(false)
  }

  const handleDemoLogin = (studentEmail: string) => {
    const user = initialUsers.find((u) => u.email === studentEmail)
    if (user) {
      setEmail(user.email)
      setPassword(user.password)
      setError("")
    }
  }

  // Get first 10 students for demo display
  const demoStudents = initialUsers.filter((u) => u.role === "student").slice(0, 10)
  const adminUser = initialUsers.find((u) => u.role === "admin")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-600">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">SIMS</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-4 md:p-8 gap-8 lg:gap-12">
        {/* Left Section */}
        <div className="flex-1 space-y-6 max-w-2xl">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-white text-balance">Student Information Management</h2>
            <p className="text-slate-400 text-lg">
              Access your academic dashboard with secure Gmail-based authentication
            </p>
          </div>

          {/* Admin Demo */}
          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Admin Access</h3>
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded bg-blue-600/20">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">System Administrator</p>
                  <p className="text-xs text-slate-400">Full system access</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 ml-11 mb-3">
                <span className="text-slate-300 font-mono">{adminUser?.email}</span>
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white border-0"
                onClick={() => handleDemoLogin(adminUser?.email || "")}
                disabled={isLoading}
              >
                Login as Admin
              </Button>
            </div>
          </div>

          {/* Student Demos */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Student Login Examples</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {demoStudents.map((student) => (
                <div
                  key={student.id}
                  className="p-3 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <div className="p-1.5 rounded bg-green-600/20 mt-0.5">
                      <Mail className="w-3 h-3 text-green-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm truncate">{student.name}</p>
                      <p className="text-xs text-slate-400 truncate">{student.email}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="w-full bg-green-600 hover:bg-green-700 text-white border-0 text-xs"
                    onClick={() => handleDemoLogin(student.email)}
                    disabled={isLoading}
                  >
                    Login
                  </Button>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              All student accounts use password: <span className="text-slate-300 font-mono">student123</span>
            </p>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <Card className="w-full max-w-md shadow-2xl border-slate-700 bg-slate-800 sticky top-8">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-white mb-2">Gmail Login</h3>
            <p className="text-slate-400 text-sm mb-6">Enter your email and password to access your dashboard</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">Your registered student or admin email</p>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-700 space-y-3">
              <p className="text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Each student</span> has their own Gmail and can see only
                their personal data.
              </p>
              <p className="text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Admin</span> can view and manage all student information.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="p-6 text-center text-slate-500 text-sm">
        <p>Student Information Management System • Secure Gmail Authentication</p>
      </div>
    </div>
  )
}
