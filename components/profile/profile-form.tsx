"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserAvatar } from "@/components/ui/user-avatar"
import { useAuth } from "@/components/providers/auth-provider"
import { Pencil, Check, X, User, Building, Shield, Mail, Phone, Globe, Briefcase, GraduationCap } from "lucide-react"
import { updateUser } from "@/services/user-service"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ChangePasswordForm } from "@/components/profile/change-password-form"
import { motion, AnimatePresence } from "framer-motion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usePhonePrefixes } from "@/hooks/use-phone-prefixes"
import { useCountries } from "@/hooks/use-countries"
import { useIndustries } from "@/hooks/use-industries"

export function ProfileForm({ locale }: { locale: Locale | undefined }) {
  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)
  const { user, refreshUserData } = useAuth()

  const [editingField, setEditingField] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("personal")

  const { phonePrefixes, isLoading: isLoadingPhonePrefixes } = usePhonePrefixes()
  const { countries, isLoading: isLoadingCountries } = useCountries()
  const { industries, isLoading: isLoadingIndustries } = useIndustries()

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phonePrefix: "",
    phoneNumber: "",
    country: user?.country || "",
    companyName: user?.companyName || "",
    industry: user?.industry || "",
    position: user?.position || "",
  })

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phonePrefix: "",
        phoneNumber: "",
        country: user.country || "",
        companyName: user.companyName || "",
        industry: user.industry || "",
        position: user.position || "",
      })
    }
  }, [user])

  useEffect(() => {
    if (user?.phoneNumber) {
      const match = user.phoneNumber.match(/^(\+\d+)\s+(.*)$/)
      if (match) {
        const [, prefix, number] = match
        const foundPrefix = phonePrefixes.find((p) => p.displayValue === prefix)

        setFormData((prev) => ({
          ...prev,
          phonePrefix: foundPrefix ? foundPrefix.value : "",
          phoneNumber: number || "",
        }))
      } else {
        setFormData((prev) => ({
          ...prev,
          phoneNumber: user.phoneNumber || "",
        }))
      }
    }
  }, [user, phonePrefixes])

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const startEditing = (field: string) => {
    setEditingField(field)
    setError(null)
    setSuccess(null)
  }

  const cancelEditing = () => {
    setEditingField(null)
    setError(null)
    setSuccess(null)

    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phonePrefix: "",
        phoneNumber: "",
        country: user.country || "",
        companyName: user.companyName || "",
        industry: user.industry || "",
        position: user.position || "",
      })
    }
  }

  const saveField = async (field: string) => {
    if (!user) return

    try {
      setIsLoading(true)
      setError(null)
      setSuccess(null)

      const updateData: any = {}

      if (field === "phoneNumber") {
        const selectedPrefix = phonePrefixes.find((p) => p.value === formData.phonePrefix)
        const prefixDisplay = selectedPrefix ? selectedPrefix.displayValue : ""

        updateData.phoneNumber = formData.phoneNumber ? `${prefixDisplay} ${formData.phoneNumber}` : null
      } else {
        const value = formData[field as keyof typeof formData]
        updateData[field] = value === "" ? null : value
      }

      console.log(`Updating ${field} with value:`, updateData[field])

      await updateUser(user.id, updateData)
      await refreshUserData()

      setSuccess(`${field} updated successfully`)
      setEditingField(null)
    } catch (err: any) {
      console.error("Update error:", err)
      setError(err.message || "Failed to update profile")
    } finally {
      setIsLoading(false)
    }
  }

  const renderEditableField = (label: string, field: string, value: string, icon: React.ReactNode) => {
    const isEditing = editingField === field

    return (
      <div className="space-y-2 group">
        <Label htmlFor={field} className="text-sm font-medium flex items-center gap-2">
          {icon}
          {label}
        </Label>
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {isEditing ? (
              <motion.div
                key="editing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Input
                  id={field}
                  value={value}
                  onChange={(e) => updateFormData(field, e.target.value)}
                  className="flex-1 border-accent/30 focus-visible:ring-accent"
                  disabled={isLoading}
                  autoFocus
                />
                <div className="flex gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => saveField(field)}
                    disabled={isLoading}
                    className="h-9 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                  >
                    <Check className="h-4 w-4 mr-1" />
                    {t.common.save}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={cancelEditing}
                    disabled={isLoading}
                    className="h-9"
                  >
                    <X className="h-4 w-4 mr-1" />
                    {t.common.cancel}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="display"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center"
              >
                <div className="flex-1 rounded-md border border-transparent bg-muted/40 px-4 py-2.5 text-sm">
                  {value || <span className="text-muted-foreground italic">{t.common.notSpecified}</span>}
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => startEditing(field)}
                  className="h-9 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-1/2 -translate-y-1/2 text-accent hover:text-accent hover:bg-accent/10"
                >
                  <Pencil className="h-3.5 w-3.5 mr-1" />
                  {t.common.edit}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  const calculateProfileCompletion = () => {
    const fields = Object.values(formData)
    const filledFields = fields.filter((field) => field && field.trim() !== "").length
    return Math.round((filledFields / fields.length) * 100)
  }

  const completionPercentage = calculateProfileCompletion()

  if (!user) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium">{t.profile.signInRequired || "Please sign in to view your profile"}</h3>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 bg-gradient-to-r from-accent/10 to-primary/5 rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <UserAvatar user={user} size="xl" className="h-28 w-28 border-4 border-white shadow-md" />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-muted-foreground mt-1">{user.email}</p>
            <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
              {user.position && (
                <div className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                  {user.position}
                </div>
              )}
              {user.companyName && (
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {user.companyName}
                </div>
              )}
              {user.country && (
                <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                  {user.country}
                </div>
              )}
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{completionPercentage}%</div>
              <div className="text-sm text-muted-foreground">{t.profile.completion}</div>
            </div>
            <div className="mt-2 w-full bg-muted rounded-full h-2.5">
              <div className="bg-accent h-2.5 rounded-full" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {(error || success || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6"
          >
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-green-50 border-green-200">
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            {isLoading && (
              <Alert className="bg-blue-50 border-blue-200">
                <AlertDescription className="text-blue-800">{t.profile.updating}</AlertDescription>
              </Alert>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Tabs defaultValue="personal" className="w-full" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 mb-8 p-1 bg-muted/50">
          <TabsTrigger
            value="personal"
            className={`flex items-center gap-2 py-3 ${activeTab === "personal" ? "data-[state=active]:bg-accent data-[state=active]:text-white" : ""}`}
          >
            <User className="h-4 w-4" />
            <span>{t.profile.personalInfo}</span>
          </TabsTrigger>
          <TabsTrigger
            value="company"
            className={`flex items-center gap-2 py-3 ${activeTab === "company" ? "data-[state=active]:bg-accent data-[state=active]:text-white" : ""}`}
          >
            <Building className="h-4 w-4" />
            <span>{t.profile.companyInfo}</span>
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className={`flex items-center gap-2 py-3 ${activeTab === "security" ? "data-[state=active]:bg-accent data-[state=active]:text-white" : ""}`}
          >
            <Shield className="h-4 w-4" />
            <span>{t.profile.security}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card className="border-accent/10 shadow-sm">
            <CardHeader className="bg-accent/5 border-b border-accent/10">
              <CardTitle className="text-accent flex items-center gap-2">
                <User className="h-5 w-5" />
                {t.profile.personalInfo}
              </CardTitle>
              <CardDescription>{t.profile.personalInfoDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {renderEditableField(
                  t.profile.form.firstName,
                  "firstName",
                  formData.firstName,
                  <User className="h-4 w-4 text-accent/70" />,
                )}
                {renderEditableField(
                  t.profile.form.lastName,
                  "lastName",
                  formData.lastName,
                  <User className="h-4 w-4 text-accent/70" />,
                )}
              </div>
              {renderEditableField(
                t.profile.form.email,
                "email",
                formData.email,
                <Mail className="h-4 w-4 text-accent/70" />,
              )}
              <div className="space-y-2 group">
                <Label htmlFor="phoneNumber" className="text-sm font-medium flex items-center gap-2">
                  <Phone className="h-4 w-4 text-accent/70" />
                  {t.profile.form.phone}
                </Label>
                <div className="relative">
                  <AnimatePresence mode="wait" initial={false}>
                    {editingField === "phoneNumber" ? (
                      <motion.div
                        key="editing-phone"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="flex gap-2 flex-1">
                          <div className="w-[120px]">
                            <Select
                              value={formData.phonePrefix}
                              onValueChange={(value) => updateFormData("phonePrefix", value)}
                              disabled={isLoadingPhonePrefixes || isLoading}
                            >
                              <SelectTrigger className="border-accent/30 focus-visible:ring-accent">
                                <SelectValue placeholder={t.auth.prefix || "Prefix"} />
                              </SelectTrigger>
                              <SelectContent className="max-h-[200px] overflow-y-auto">
                                {isLoadingPhonePrefixes ? (
                                  <SelectItem value="loading" disabled>
                                    {t.common.loading}
                                  </SelectItem>
                                ) : (
                                  phonePrefixes.map((prefix) => (
                                    <SelectItem key={prefix.value} value={prefix.value}>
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
                            value={formData.phoneNumber}
                            onChange={(e) => updateFormData("phoneNumber", e.target.value)}
                            className="flex-1 border-accent/30 focus-visible:ring-accent"
                            disabled={isLoading}
                            placeholder={t.auth.phoneNumber || "Phone number"}
                            autoFocus
                          />
                        </div>
                        <div className="flex gap-1">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => saveField("phoneNumber")}
                            disabled={isLoading}
                            className="h-9 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            {t.common.save}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={cancelEditing}
                            disabled={isLoading}
                            className="h-9"
                          >
                            <X className="h-4 w-4 mr-1" />
                            {t.common.cancel}
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="display-phone"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center"
                      >
                        <div className="flex-1 rounded-md border border-transparent bg-muted/40 px-4 py-2.5 text-sm">
                          {user.phoneNumber || (
                            <span className="text-muted-foreground italic">{t.common.notSpecified}</span>
                          )}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing("phoneNumber")}
                          className="h-9 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-1/2 -translate-y-1/2 text-accent hover:text-accent hover:bg-accent/10"
                        >
                          <Pencil className="h-3.5 w-3.5 mr-1" />
                          {t.common.edit}
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="space-y-2 group">
                <Label htmlFor="country" className="text-sm font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4 text-accent/70" />
                  {t.profile.form.country}
                </Label>
                <div className="relative">
                  <AnimatePresence mode="wait" initial={false}>
                    {editingField === "country" ? (
                      <motion.div
                        key="editing-country"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="flex-1">
                          <Select
                            value={formData.country}
                            onValueChange={(value) => updateFormData("country", value)}
                            disabled={isLoadingCountries || isLoading}
                          >
                            <SelectTrigger className="border-accent/30 focus-visible:ring-accent">
                              <SelectValue placeholder={t.auth.selectCountry || "Select country"} />
                            </SelectTrigger>
                            <SelectContent className="max-h-[200px] overflow-y-auto">
                              {isLoadingCountries ? (
                                <SelectItem value="loading" disabled>
                                  {t.common.loadingCountries || "Loading countries..."}
                                </SelectItem>
                              ) : (
                                countries.map((country) => (
                                  <SelectItem key={country.value} value={country.value}>
                                    {country.label}
                                  </SelectItem>
                                ))
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => saveField("country")}
                            disabled={isLoading}
                            className="h-9 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            {t.common.save}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={cancelEditing}
                            disabled={isLoading}
                            className="h-9"
                          >
                            <X className="h-4 w-4 mr-1" />
                            {t.common.cancel}
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="display-country"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center"
                      >
                        <div className="flex-1 rounded-md border border-transparent bg-muted/40 px-4 py-2.5 text-sm">
                          {user?.country ? (
                            countries.find((c) => c.value === user.country)?.label || user.country
                          ) : (
                            <span className="text-muted-foreground italic">{t.common.notSpecified}</span>
                          )}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing("country")}
                          className="h-9 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-1/2 -translate-y-1/2 text-accent hover:text-accent hover:bg-accent/10"
                        >
                          <Pencil className="h-3.5 w-3.5 mr-1" />
                          {t.common.edit}
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company">
          <Card className="border-accent/10 shadow-sm">
            <CardHeader className="bg-accent/5 border-b border-accent/10">
              <CardTitle className="text-accent flex items-center gap-2">
                <Building className="h-5 w-5" />
                {t.profile.companyInfo}
              </CardTitle>
              <CardDescription>{t.profile.companyInfoDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {renderEditableField(
                t.profile.form.company,
                "companyName",
                formData.companyName,
                <Briefcase className="h-4 w-4 text-accent/70" />,
              )}

              <div className="space-y-2 group">
                <Label htmlFor="industry" className="text-sm font-medium flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-accent/70" />
                  {t.profile.form.industry}
                </Label>
                <div className="relative">
                  <AnimatePresence mode="wait" initial={false}>
                    {editingField === "industry" ? (
                      <motion.div
                        key="editing-industry"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="flex-1">
                          <Select
                            value={formData.industry}
                            onValueChange={(value) => updateFormData("industry", value)}
                            disabled={isLoadingIndustries || isLoading}
                          >
                            <SelectTrigger className="border-accent/30 focus-visible:ring-accent">
                              <SelectValue placeholder={t.auth.selectIndustry || "Select industry"} />
                            </SelectTrigger>
                            <SelectContent className="max-h-[200px] overflow-y-auto">
                              {isLoadingIndustries ? (
                                <SelectItem value="loading" disabled>
                                  {t.common.loadingIndustries || "Loading industries..."}
                                </SelectItem>
                              ) : (
                                industries.map((industry) => (
                                  <SelectItem key={industry.value} value={industry.value}>
                                    {industry.label}
                                  </SelectItem>
                                ))
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => saveField("industry")}
                            disabled={isLoading}
                            className="h-9 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            {t.common.save}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={cancelEditing}
                            disabled={isLoading}
                            className="h-9"
                          >
                            <X className="h-4 w-4 mr-1" />
                            {t.common.cancel}
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="display-industry"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center"
                      >
                        <div className="flex-1 rounded-md border border-transparent bg-muted/40 px-4 py-2.5 text-sm">
                          {user?.industry ? (
                            industries.find((i) => i.value === user.industry)?.label || user.industry
                          ) : (
                            <span className="text-muted-foreground italic">{t.common.notSpecified}</span>
                          )}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing("industry")}
                          className="h-9 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-1/2 -translate-y-1/2 text-accent hover:text-accent hover:bg-accent/10"
                        >
                          <Pencil className="h-3.5 w-3.5 mr-1" />
                          {t.common.edit}
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              {renderEditableField(
                t.profile.form.job,
                "position",
                formData.position,
                <Briefcase className="h-4 w-4 text-accent/70" />,
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <ChangePasswordForm locale={validLocale} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
