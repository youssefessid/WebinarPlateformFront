"use client"

import type React from "react"

import { useState } from "react"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { validatePassword, getPasswordStrength } from "@/lib/password-validation"
import { changePassword } from "@/services/user-service"
import { Progress } from "@/components/ui/progress"
import { Eye, EyeOff, Shield, Lock, Unlock } from "lucide-react"
import { motion } from "framer-motion"

export function ChangePasswordForm({ locale }: { locale: Locale | undefined }) {
  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    setError(null)
    setSuccess(null)

    if (field === "newPassword") {
      const validation = validatePassword(value)
      setValidationErrors(validation.errors)
    }

    if (field === "confirmPassword" || (field === "newPassword" && formData.confirmPassword)) {
      if (field === "newPassword" && formData.confirmPassword && value !== formData.confirmPassword) {
        setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), "Passwords do not match"])
      } else if (field === "confirmPassword" && value !== formData.newPassword) {
        setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), "Passwords do not match"])
      } else {
        setValidationErrors((prev) => prev.filter((e) => !e.includes("match")))
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!formData.currentPassword) {
      setError("Current password is required")
      return
    }

    if (!formData.newPassword) {
      setError("New password is required")
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    const validation = validatePassword(formData.newPassword)
    if (!validation.isValid) {
      setValidationErrors(validation.errors)
      setError("Please fix the password issues")
      return
    }

    setIsLoading(true)

    try {
      await changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        confirmationPassword: formData.confirmPassword,
      })

      setSuccess("Password changed successfully")
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
      setValidationErrors([])
    } catch (err: any) {
      setError(err.message || "Failed to change password")
    } finally {
      setIsLoading(false)
    }
  }

  const passwordStrength = getPasswordStrength(formData.newPassword)
  const strengthPercentage = passwordStrength === "weak" ? 33 : passwordStrength === "medium" ? 66 : 100

  const strengthColor =
    passwordStrength === "weak" ? "bg-destructive" : passwordStrength === "medium" ? "bg-yellow-500" : "bg-green-500"

  return (
    <Card className="border-accent/10 shadow-sm">
      <CardHeader className="bg-accent/5 border-b border-accent/10">
        <CardTitle className="text-accent flex items-center gap-2">
          <Shield className="h-5 w-5" />
          {t.profile.changePassword}
        </CardTitle>
        <CardDescription>
          {t.profile.changePasswordDescription || "Update your password to keep your account secure"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="currentPassword" className="flex items-center gap-2">
              <Unlock className="h-4 w-4 text-accent/70" />
              {t.auth.currentPassword || "Current Password"}
            </Label>
            <div className="relative">
              <Input
                id="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                value={formData.currentPassword}
                onChange={(e) => updateFormData("currentPassword", e.target.value)}
                disabled={isLoading}
                className="border-accent/30 focus-visible:ring-accent pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              >
                {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword" className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-accent/70" />
              {t.auth.newPassword || "New Password"}
            </Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                value={formData.newPassword}
                onChange={(e) => updateFormData("newPassword", e.target.value)}
                disabled={isLoading}
                className="border-accent/30 focus-visible:ring-accent pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {formData.newPassword && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-2 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {t.auth.passwordStrength || "Password strength"}
                  </span>
                  <span
                    className={`text-xs font-medium capitalize ${
                      passwordStrength === "weak"
                        ? "text-destructive"
                        : passwordStrength === "medium"
                          ? "text-yellow-600"
                          : "text-green-600"
                    }`}
                  >
                    {passwordStrength}
                  </span>
                </div>
                <Progress value={strengthPercentage} className={strengthColor} />
              </motion.div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-accent/70" />
              {t.auth.confirmNewPassword || "Confirm New Password"}
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                disabled={isLoading}
                className="border-accent/30 focus-visible:ring-accent pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {validationErrors.length > 0 && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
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
            </motion.div>
          )}
//
          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          {success && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <Alert className="bg-green-50 border-green-200">
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          <div className="flex justify-end">
            <Button type="submit" className="bg-accent hover:bg-accent/90 px-8" disabled={isLoading}>
              {isLoading ? t.common.loading || "Changing Password..." : t.profile.changePassword}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
