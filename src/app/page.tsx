"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/context/authContext"
import { BarChart3, Clock, Brain, Trophy } from "lucide-react"

export default function HomePage() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      
    </div>
  )
}
