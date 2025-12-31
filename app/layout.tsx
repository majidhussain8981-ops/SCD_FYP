import type React from "react"
import { StoreProvider } from "@/lib/store-context"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import "./globals.css"
import type { Metadata } from "next"
import { Analytics } from "@/components/analytics"
import { AuthProvider } from "@/lib/auth-context"

export const metadata: Metadata = {
  title: "SIMS - Student Information Management System",
  description: "Centralized student record management system",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          <StoreProvider>
            <div className="flex h-screen bg-background">
              <Sidebar />
              <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-auto">{children}</main>
              </div>
            </div>
          </StoreProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
