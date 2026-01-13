"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Brain, LogOut } from "lucide-react"
import { Button } from "./common/button"

export function Header() {
  const router = useRouter()
  const [hasUser, setHasUser] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("user")
    setHasUser(!!user)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <header className="border-b border-[#E5E7EB] sticky top-0 bg-white/90 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#22C55E] rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#6366F1] to-[#22C55E] bg-clip-text text-transparent">
            Quiz App
          </h1>
        </div>

        {hasUser ? (
          <Button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/auth/login")}
            className="bg-[#6366F1] hover:bg-[#4F46E5] text-white"
          >
            Get Started
          </Button>
        )}
      </div>
    </header>
  )
}
