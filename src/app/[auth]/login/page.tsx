"use client"

import { useState } from "react"
import { useAuth } from "@/context/authContext"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleLogin = () => {
    if (!username) return
    login(username)
    router.push("/quiz")
  }

  return (
    <div>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
