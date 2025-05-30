"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { requestPasswordReset } from "@/services/auth"
import { Logo } from "@/components/ui/logo"

export function ForgotPasswordForm({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setIsLoading(true)

    try {
      if (!email) {
        throw new Error("Email is required")
      }

      await requestPasswordReset(email)
      setSuccess(true)
    } catch (error: any) {
      setError(error.message || "Failed to send password reset email")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid gap-6">
      <div className="flex justify-center mb-4">
        <Logo className="h-12 w-auto" />
      </div>

      {!success ? (
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">{t.auth.email}</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                disabled={isLoading}
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90">
              {isLoading ? "Sending..." : "Send Reset Link"}
            </Button>
          </div>
        </form>
      ) : (
        <Alert className="bg-green-50 border-green-200">
          <AlertDescription className="text-green-800">
            If an account exists with this email, you will receive a password reset link shortly. Please check your
            email and click on the link to reset your password.
          </AlertDescription>
        </Alert>
      )}

      <div className="text-center text-sm">
        <Link href={`/${locale}/sign-in`} className="font-medium text-accent hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  )
}
