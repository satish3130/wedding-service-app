"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple demo login
    router.push("/admin/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-serif font-bold">BWG</h1>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="text-xs">
                Scheduled Send
              </Button>
              <Button variant="ghost" size="sm" className="text-xs">
                Email Sent Status
              </Button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Search"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Remember me?</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <label htmlFor="remember" className="text-sm">
                    Yes
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Manage Privacy policy</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox id="privacy" />
                  <label htmlFor="privacy" className="text-sm">
                    Agree
                  </label>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full bg-[#C4A574] hover:bg-[#B39566] text-white">
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
