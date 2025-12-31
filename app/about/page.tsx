"use client"

import { Card } from "@/components/ui/card"
import { Users, Target, Zap, Shield, BarChart3, Layers } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Majid Hussain",
      rollNumber: "SP24-BSSE-0089",
      role: "Developer",
      image: "/diverse-avatars.png",
    },
    {
      id: 2,
      name: "Hanif Khan",
      rollNumber: "SP24-BSSE-0092",
      role: "Developer",
      image: "/diverse-avatars.png",
    },
  ]

  const features = [
    {
      icon: Users,
      title: "Student Management",
      description:
        "Add, edit, and manage student records with comprehensive information including personal details, contact information, and enrollment status.",
    },
    {
      icon: Layers,
      title: "Course Management",
      description:
        "Organize and manage courses by semester, assign instructors, and maintain course details for better academic planning.",
    },
    {
      icon: BarChart3,
      title: "Attendance Tracking",
      description:
        "Track student attendance efficiently with detailed records by course and date, supporting present, absent, and late statuses.",
    },
    {
      icon: Target,
      title: "Grade Management",
      description:
        "Record and manage student grades automatically with grade calculation based on marks and semester tracking.",
    },
    {
      icon: Shield,
      title: "Data Integrity",
      description:
        "Maintain data accuracy with confirmation dialogs for deletions and organized storage preventing data duplication.",
    },
    {
      icon: Zap,
      title: "User-Friendly Interface",
      description:
        "Clean, intuitive dashboard design with easy navigation and responsive layout for seamless experience across devices.",
    },
  ]

  const problemStatement = `Many educational institutions still store and manage student data manually or through scattered systems. This causes several critical issues: data duplication, inconsistencies, difficulty retrieving information, lack of centralized control, and inefficient resource utilization. Manual systems are prone to errors and make it challenging for administrators to maintain accurate records.`

  const solution = `SIMS (Student Information Management System) is a centralized, secure web application designed to solve these challenges. It provides a unified platform where administrators can efficiently manage all student-related information, course details, attendance records, and grades in one place. The system reduces data duplication, maintains data integrity, and simplifies updating and retrieving student information.`

  return (
    <div className="p-8 space-y-12">
      {/* Project Overview */}
      <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h1 className="text-4xl font-bold mb-4">Student Information Management System</h1>
        <p className="text-lg text-muted-foreground mb-6">
          A comprehensive, centralized platform for managing student records, courses, attendance, and grades
          efficiently and securely.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <p className="text-sm font-medium text-muted-foreground">Version</p>
            <p className="text-2xl font-bold">1.0</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <p className="text-sm font-medium text-muted-foreground">Status</p>
            <p className="text-2xl font-bold text-green-600">Active</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <p className="text-sm font-medium text-muted-foreground">Last Updated</p>
            <p className="text-2xl font-bold">December 2024</p>
          </div>
        </div>
      </Card>

      {/* Problem Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-8 border-red-200 bg-red-50">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-6 h-6 text-red-600" />
            <h2 className="text-2xl font-bold">Problem Statement</h2>
          </div>
          <p className="text-base leading-relaxed text-foreground">{problemStatement}</p>
        </Card>

        <Card className="p-8 border-green-200 bg-green-50">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-bold">Proposed Solution</h2>
          </div>
          <p className="text-base leading-relaxed text-foreground">{solution}</p>
        </Card>
      </div>

      {/* Key Features */}
      <div>
        <h2 className="text-3xl font-bold mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Team Members */}
      <div>
        <h2 className="text-3xl font-bold mb-8">Project Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMembers.map((member) => (
            <Card key={member.id} className="p-8 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-muted">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
              <p className="text-sm font-medium text-primary mb-2">{member.rollNumber}</p>
              <p className="text-muted-foreground">{member.role}</p>
              <p className="text-xs text-muted-foreground mt-3">BS Software Engineering</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Technical Stack */}
      <Card className="p-8 bg-slate-50">
        <h2 className="text-2xl font-bold mb-6">Technical Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold text-lg mb-3">Frontend</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>React 19</li>
              <li>Next.js 16</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Shadcn UI</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Features</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>CRUD Operations</li>
              <li>Search & Filtering</li>
              <li>Form Validation</li>
              <li>State Management</li>
              <li>Responsive Design</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Data Management</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Client-side State</li>
              <li>React Context API</li>
              <li>Local Storage Ready</li>
              <li>Sample Data Included</li>
              <li>Easy Scalability</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* How to Use */}
      <Card className="p-8 border-indigo-200 bg-indigo-50">
        <h2 className="text-2xl font-bold mb-6">Getting Started</h2>
        <ol className="space-y-4 text-base">
          <li className="flex gap-3">
            <span className="font-bold text-indigo-600 min-w-fit">1.</span>
            <span>
              <strong>Navigate the Dashboard:</strong> Get an overview of your institution's data with summary
              statistics and recent records.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-indigo-600 min-w-fit">2.</span>
            <span>
              <strong>Manage Students:</strong> Add new students, view records, search by name/roll number, and update
              information.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-indigo-600 min-w-fit">3.</span>
            <span>
              <strong>Organize Courses:</strong> Create courses, assign instructors, and manage semester-wise course
              structure.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-indigo-600 min-w-fit">4.</span>
            <span>
              <strong>Track Attendance:</strong> Mark student attendance for each course with status filtering and date
              tracking.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-indigo-600 min-w-fit">5.</span>
            <span>
              <strong>Record Grades:</strong> Enter marks which automatically calculate grades, and generate result
              cards per student.
            </span>
          </li>
        </ol>
      </Card>

      {/* Footer Note */}
      <div className="text-center py-8 border-t border-border">
        <p className="text-muted-foreground text-sm">SIMS v1.0 | Built for Educational Excellence | 2024</p>
        <p className="text-muted-foreground text-xs mt-2">
          This system is designed to streamline academic record management and improve institutional efficiency.
        </p>
      </div>
    </div>
  )
}
