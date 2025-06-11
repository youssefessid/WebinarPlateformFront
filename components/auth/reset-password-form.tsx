"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { validatePassword, getPasswordStrength } from "@/lib/password-validation"
import { resetPassword } from "@/services/auth"
import { Logo } from "@/components/ui/logo"
import { Eye, EyeOff } from "lucide-react"

export function ResetPasswordForm({ locale, token }: { locale: Locale; token: string }) {
  const t = getTranslations(locale)
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [success, setSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    setError("")

    const validation = validatePassword(value)
    setValidationErrors(validation.errors)

    if (confirmPassword && value !== confirmPassword) {
      setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), "Passwords do not match"])
    } else if (confirmPassword) {
      setValidationErrors((prev) => prev.filter((e) => !e.includes("match")))
    }
  }

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value)
    setError("")

    if (value !== password) {
      setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), "Passwords do not match"])
    } else {
      setValidationErrors((prev) => prev.filter((e) => !e.includes("match")))
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (!token) {
        throw new Error("Invalid or missing reset token")
      }

      if (!password) {
        throw new Error("Password is required")
      }

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match")
      }

      const validation = validatePassword(password)
      if (!validation.isValid) {
        setValidationErrors(validation.errors)
        throw new Error("Please fix the password issues")
      }

      await resetPassword(token, password, confirmPassword)
      setSuccess(true)

      setTimeout(() => {
        router.push(`/${locale}/sign-in`)
      }, 3000)
    } catch (error: any) {
      setError(error.message || "Failed to reset password")
    } finally {
      setIsLoading(false)
    }
  }

  const passwordStrength = getPasswordStrength(password)
  const strengthPercentage = passwordStrength === "weak" ? 33 : passwordStrength === "medium" ? 66 : 100

  const strengthColor =
    passwordStrength === "weak" ? "bg-destructive" : passwordStrength === "medium" ? "bg-yellow-500" : "bg-green-500"

  if (!token) {
    return (
      <Alert variant="destructive">
        <AlertDescription>Invalid or missing reset token. Please request a new password reset link.</AlertDescription>
      </Alert>
    )
  }

  if (success) {
    return (
      <Alert className="bg-green-50 border-green-200">
        <AlertDescription className="text-green-800">{t.auth.resetPassword.success}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="grid gap-6">
      <div className="flex justify-center mb-4">
        <Logo className="h-12 w-auto" />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="password">{t.auth.resetPassword.password}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                required
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {password && (
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{t.auth.resetPassword.strength}</span>
                  <span className="text-xs font-medium capitalize">{passwordStrength}</span>
                </div>
                <Progress value={strengthPercentage} className={strengthColor} />
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">{t.auth.resetPassword.confirmPassword}</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                required
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                onClick={toggleConfirmPasswordVisibility}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {validationErrors.length > 0 && (
            <Alert variant="destructive">
              <AlertDescription>
                <ul className="list-disc pl-5 space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index} className="text-sm">
                      {error}
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90">
            {isLoading ? t.common.loading : t.auth.resetPassword.button}
          </Button>
        </div>
      </form>

      <div className="text-center text-sm">
        <Link href={`/${locale}/sign-in`} className="font-medium text-accent hover:underline">
          {t.auth.resetPassword.backToSignIn || "Back to Sign In"}
        </Link>
      </div>
    </div>
  )
}
