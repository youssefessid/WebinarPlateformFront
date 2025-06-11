"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/providers/auth-provider"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { validatePassword, getPasswordStrength } from "@/lib/password-validation"
import { Logo } from "@/components/ui/logo"
import { Eye, EyeOff } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCountries } from "@/hooks/use-countries"
import { useIndustries } from "@/hooks/use-industries"
import { usePhonePrefixes } from "@/hooks/use-phone-prefixes"

export function SignUpForm({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const { signUp } = useAuth()
  const router = useRouter()

  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { countries, isLoading: isLoadingCountries } = useCountries()
  const { industries, isLoading: isLoadingIndustries } = useIndustries()
  const { phonePrefixes, isLoading: isLoadingPhonePrefixes } = usePhonePrefixes()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phonePrefix: "",
    phoneNumber: "",
    country: "",
    companyName: "",
    industry: "",
    position: "",
  })

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    setError("")

    if (field === "password") {
      const validation = validatePassword(value)
      setValidationErrors(validation.errors)
      if (formData.confirmPassword && value !== formData.confirmPassword) {
        setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), t.auth.signUp.passwordMatchError])
      } else if (formData.confirmPassword) {
        setValidationErrors((prev) => prev.filter((e) => !e.includes("match")))
      }
    }

    if (field === "confirmPassword") {
      if (value !== formData.password) {
        setValidationErrors((prev) => [...prev.filter((e) => !e.includes("match")), t.auth.signUp.passwordMatchError])
      } else {
        setValidationErrors((prev) => prev.filter((e) => !e.includes("match")))
      }
    }
  }

  const handleNext = () => {
    if (step === 1) {
      if (!formData.email || !formData.password || !formData.confirmPassword) {
        setError(t.auth.signUp.requiredFieldsError)
        return
      }

      if (formData.password !== formData.confirmPassword) {
        setError(t.auth.signUp.passwordMatchError)
        return
      }

      const validation = validatePassword(formData.password)
      if (!validation.isValid) {
        setValidationErrors(validation.errors)
        setError(t.auth.signUp.passwordFixError)
        return
      }
    } else if (step === 2) {
      if (!formData.firstName || !formData.lastName) {
        setError(t.auth.signUp.requiredFieldsError)
        return
      }
    }

    setError("")
    setStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setStep((prev) => prev - 1)
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const selectedPrefix = phonePrefixes.find((p) => p.value === formData.phonePrefix)
      const prefixDisplay = selectedPrefix ? selectedPrefix.displayValue : ""
      const userData = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber:
          formData.phoneNumber && formData.phonePrefix ? `${prefixDisplay} ${formData.phoneNumber}` : undefined,
        country: formData.country || undefined,
        companyName: formData.companyName || undefined,
        industry: formData.industry || undefined,
        position: formData.position || undefined,
        role: "Participant" as const,
      }

      const success = await signUp(userData)

      if (success) {
        router.push(`/${locale}`)
      } else {
        setError(t.auth.signUp.accountCreationError)
      }
    } catch (error) {
      setError(t.auth.signUp.signUpError)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  const passwordStrength = getPasswordStrength(formData.password)
  const strengthPercentage = passwordStrength === "weak" ? 33 : passwordStrength === "medium" ? 66 : 100
  const strengthColor =
    passwordStrength === "weak" ? "bg-destructive" : passwordStrength === "medium" ? "bg-yellow-500" : "bg-green-500"

  return (
    <Card className="border-accent/20">
      <CardHeader className="bg-accent/5 rounded-t-lg py-3">
        <div className="flex justify-center mb-2">
          <Logo className="h-8 w-auto" />
        </div>
        <CardTitle className="text-center text-accent text-lg">
          {`Step ${step} - ${step === 1 ? t.auth.signUp.title : step === 2 ? "Personal Information" : "Company Information"}`}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-3 pb-4">
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="grid gap-3">
              <div className="grid gap-1">
                <Label htmlFor="email" className="text-sm">
                  {t.auth.signUp.email}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  required
                  className="h-8 text-sm"
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="password" className="text-sm">
                  {t.auth.signUp.password}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => updateFormData("password", e.target.value)}
                    required
                    className="h-8 text-sm"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-2 text-muted-foreground"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                </div>
                {formData.password && (
                  <div className="mt-1 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{t.auth.resetPassword.strength}</span>
                      <span className="text-xs capitalize">{passwordStrength}</span>
                    </div>
                    <Progress value={strengthPercentage} className={`h-1 ${strengthColor}`} />
                  </div>
                )}
              </div>

              <div className="grid gap-1">
                <Label htmlFor="confirmPassword" className="text-sm">
                  {t.auth.signUp.confirmPassword}
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                    required
                    className="h-8 text-sm"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-2 text-muted-foreground"
                    onClick={toggleConfirmPasswordVisibility}
                  >
                    {showConfirmPassword ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                </div>
              </div>

              {validationErrors.length > 0 && (
                <Alert variant="destructive" className="py-2">
                  <AlertDescription>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {validationErrors.map((error, index) => (
                        <li key={index} className="text-xs">
                          {error}
                        </li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-3">
              <div className="grid gap-1">
                <Label htmlFor="firstName" className="text-sm">
                  {t.auth.signUp.firstName}
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  required
                  className="h-8 text-sm"
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="lastName" className="text-sm">
                  {t.auth.signUp.lastName}
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  required
                  className="h-8 text-sm"
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="phoneNumber" className="text-sm">
                  {t.common.phone}
                </Label>
                <div className="flex gap-2">
                  <div className="w-[120px]">
                    <Select
                      value={formData.phonePrefix}
                      onValueChange={(value) => updateFormData("phonePrefix", value)}
                      disabled={isLoadingPhonePrefixes}
                    >
                      <SelectTrigger className="h-8 text-sm">
                        <SelectValue placeholder={t.common.prefix} />
                      </SelectTrigger>
                      <SelectContent className="max-h-[200px] overflow-y-auto">
                        {isLoadingPhonePrefixes ? (
                          <SelectItem value="loading" disabled>
                            Loading...
                          </SelectItem>
                        ) : (
                          phonePrefixes.map((prefix) => (
                            <SelectItem key={prefix.value} value={prefix.value} className="text-sm">
                              <span className="flex items-center gap-2">
                                <span className="font-medium">{prefix.displayValue}</span>
                                <span className="text-muted-foreground text-xs">
                                  ({prefix.label.split(" ").pop()?.replace(/[()]/g, "")})
                                </span>
                              </span>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => updateFormData("phoneNumber", e.target.value)}
                    className="flex-1 h-8 text-sm"
                    placeholder={t.common.phoneNumber}
                  />
                </div>
              </div>

              <div className="grid gap-1">
                <Label htmlFor="country" className="text-sm">
                  {t.common.country}
                </Label>
                <Select
                  value={formData.country}
                  onValueChange={(value) => updateFormData("country", value)}
                  disabled={isLoadingCountries}
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue placeholder={t.common.selectCountry} />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    {isLoadingCountries ? (
                      <SelectItem value="loading" disabled>
                        Loading countries...
                      </SelectItem>
                    ) : (
                      countries.map((country) => (
                        <SelectItem key={country.value} value={country.value} className="text-sm">
                          {country.label}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-3">
              <div className="grid gap-1">
                <Label htmlFor="companyName" className="text-sm">
                  {t.common.company}
                </Label>
                <Input
                  id="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => updateFormData("companyName", e.target.value)}
                  className="h-8 text-sm"
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="industry" className="text-sm">
                  {t.common.industry}
                </Label>
                <Select
                  value={formData.industry}
                  onValueChange={(value) => updateFormData("industry", value)}
                  disabled={isLoadingIndustries}
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue placeholder={t.common.selectIndustry} />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    {isLoadingIndustries ? (
                      <SelectItem value="loading" disabled>
                        Loading industries...
                      </SelectItem>
                    ) : (
                      industries.map((industry) => (
                        <SelectItem key={industry.value} value={industry.value} className="text-sm">
                          {industry.label}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-1">
                <Label htmlFor="position" className="text-sm">
                  {t.auth.signUp.jobTitle}
                </Label>
                <Input
                  id="position"
                  type="text"
                  value={formData.position}
                  onChange={(e) => updateFormData("position", e.target.value)}
                  className="h-8 text-sm"
                />
              </div>
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="mt-3 py-2">
              <AlertDescription className="text-xs">{error}</AlertDescription>
            </Alert>
          )}
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 py-3">
        <div className="flex w-full justify-between">
          {step > 1 ? (
            <Button type="button" variant="outline" className="h-8 text-sm px-3" onClick={handleBack}>
              {t.common.back}
            </Button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <Button type="button" onClick={handleNext} className="h-8 text-sm px-3 bg-accent hover:bg-accent/90">
              {t.common.next}
            </Button>
          ) : (
            <Button
              type="submit"
              onClick={handleSubmit}
              disabled={isLoading}
              className="h-8 text-sm px-3 bg-accent hover:bg-accent/90"
            >
              {isLoading ? t.common.loading : t.auth.signUp.button}
            </Button>
          )}
        </div>

        <div className="text-center text-xs">
          {t.auth.signUp.alreadyHaveAccount}{" "}
          <Link href={`/${locale}/sign-in`} className="font-medium text-accent hover:underline">
            {t.auth.signUp.signIn}
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
