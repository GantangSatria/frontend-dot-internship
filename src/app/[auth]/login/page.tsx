"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "@/context/authContext"
import { useRouter } from "next/navigation"
import { Brain, ArrowRight } from "lucide-react"
import { Button } from "@/components/common/button"
import { Input } from "@/components/auth/input"
import { Card } from "@/components/common/card"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleLogin = () => {
    if (!username.trim()) {
      setError("Please enter a username")
      return
    }
    if (username.length < 3) {
      setError("Username must be at least 3 characters")
      return
    }
    login(username)
    router.push("/quiz")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Quiz App</h1>
          <p className="text-gray-500">Sign in to your account</p>
        </div>

        <Card className="space-y-6">
          <Input
            label="Username"
            placeholder="Enter your username"
            value={username}
            onChange={(e:any) => {
              setUsername(e.target.value)
              setError("")
            }}
            onKeyDown={handleKeyPress}
            error={error}
          />

          <Button onClick={handleLogin} variant="primary" size="lg" className="w-full">
            Continue to Quiz
            <ArrowRight className="w-4 h-4" />
          </Button>

          <div className="text-center text-sm">
            <p>Create a username to get started</p>
          </div>
        </Card>

        <Card className="mt-8 bg-secondary/50">
          <p className="text-sm text-gray-500 text-center">
            Quiz app for pt DOT indonesia internship
          </p>
        </Card>
      </div>
    </div>
  )
}
