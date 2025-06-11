"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { format, parseISO, differenceInDays } from "date-fns"
import {
  Calendar,
  Clock,
  Users,
  ArrowLeft,
  Share2,
  CheckCircle,
  Globe,
  MessageSquare,
  Video,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { getTranslations } from "@/lib/translations"
import { getDisplayStatus } from "@/services/webinar-service"
import { getWebinarForms } from "@/services/form-service"
import type { Webinar } from "@/types/webinar"
import type { Locale } from "@/types/locale"
import { WebinarFormQuestions } from "./webinar-form-questions"
import axiosInstance from "@/lib/axios"
import { useAuth } from "@/components/providers/auth-provider"
import { useToast } from "@/hooks/use-toast"

interface WebinarRegistrationPageProps {
  webinar: Webinar
  locale: Locale
}

export function WebinarRegistrationPage({ webinar, locale }: WebinarRegistrationPageProps) {
  const t = getTranslations(locale)
  const { user } = useAuth()
  const { toast } = useToast()
  const [isRegistered, setIsRegistered] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [hasForms, setHasForms] = useState<boolean | null>(null)
  const [formQuestions, setFormQuestions] = useState<any[]>([])
  const [formResponses, setFormResponses] = useState<any[]>([])
  const [isLoadingForms, setIsLoadingForms] = useState(true)
  const [formDialogOpen, setFormDialogOpen] = useState(false)
  const [formValidationError, setFormValidationError] = useState("")
  const [isAlreadyRegistered, setIsAlreadyRegistered] = useState(false)
  const [isCheckingRegistration, setIsCheckingRegistration] = useState(true)


  const dateString = webinar.scheduledDateTime || webinar.date
  const parsedDate = dateString ? parseISO(dateString) : new Date()
  const formattedDate = format(parsedDate, "MMMM d, yyyy")
  const formattedTime = format(parsedDate, "HH:mm")
  const duration = webinar.durationMinutes || 60


  const daysUntil = dateString ? differenceInDays(parsedDate, new Date()) : 0
  const daysText = daysUntil > 0 ? `${t.webinars.liveIn} ${daysUntil} ${t.webinars.days}` : t.webinars.today


  const displayStatus = webinar.status || getDisplayStatus(webinar)

  const thumbnailUrl = webinar.thumbnailImageUrl || webinar.thumbnail || "/webinar-announcement.png"

  const categoryDisplay = webinar.categoryName || webinar.category || "General"
  const tags = webinar.tagNames || webinar.tags || []


  const attendeesCount = webinar.registrations?.length || webinar.attendees || 0

  const getInitials = (name: string) => {
    if (!name || typeof name !== "string") return "?"
    const nameParts = name.trim().split(/\s+/)
    if (nameParts.length >= 2) {
      return `${nameParts[0][0] || ""}${nameParts[nameParts.length - 1][0] || ""}`.toUpperCase()
    }
    return nameParts[0][0]?.toUpperCase() || "?"
  }


  useEffect(() => {
    const checkRegistrationStatus = async () => {
      if (!user || !user.id) {
        setIsCheckingRegistration(false)
        return
      }

      setIsCheckingRegistration(true)
      try {
        const response = await axiosInstance.get(`/api/registration/users/${user.id}/registrations`)

        if (response.data && Array.isArray(response.data)) {
          const isRegisteredForWebinar = response.data.some((registration) => registration.webinarId === webinar.id)

          if (isRegisteredForWebinar) {
            setIsAlreadyRegistered(true)
            setIsRegistered(true)
          }
        }
      } catch (error) {
        console.error("Error checking registration status:", error)
      } finally {
        setIsCheckingRegistration(false)
      }
    }

    checkRegistrationStatus()
  }, [user, webinar.id])


  useEffect(() => {
    const checkForms = async () => {
      try {
        setIsLoadingForms(true)
        const forms = await getWebinarForms(webinar.id.toString())
        const preRegistrationForms = forms.filter((form) => form.formType === "PRE_REGISTRATION")

        if (preRegistrationForms.length > 0) {
          setHasForms(true)
          const allQuestions = preRegistrationForms.flatMap((form) => form.questions || [])
          setFormQuestions(allQuestions)
        } else {
          setHasForms(false)
        }
      } catch (error) {
        console.error("Error checking webinar forms:", error)
        setHasForms(false)
      } finally {
        setIsLoadingForms(false)

        if (formQuestions.length === 0 && hasForms) {
          setFormQuestions([
            {
              id: "q1",
              text: "What is your name?",
              questionType: "TEXT",
              isRequired: true,
            },
            {
              id: "q2",
              text: "What is your company?",
              questionType: "TEXT",
              isRequired: false,
            },
            {
              id: "q3",
              text: "How did you hear about this webinar?",
              questionType: "MULTIPLE_CHOICE",
              isRequired: true,
              options: ["Social Media", "Email", "Website", "Colleague", "Other"],
            },
            {
              id: "q4",
              text: "What topics are you interested in?",
              questionType: "CHECKBOX",
              isRequired: false,
              options: ["Technology", "Marketing", "Business", "Design", "Other"],
            },
            {
              id: "q5",
              text: "Do you have any questions for the speaker?",
              questionType: "TEXT",
              isRequired: false,
            },
          ])
        }
      }
    }

    checkForms()
  }, [webinar.id])


  const handleResponseChange = (questionId: string, answer: string) => {
    setFormResponses((prev) => {
      const existingIndex = prev.findIndex((r) => r.questionId === questionId)

      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex] = { questionId, answer }
        return updated
      } else {
        return [...prev, { questionId, answer }]
      }
    })
  }


  const handleDirectRegister = async () => {
    if (isAlreadyRegistered) {
      toast({
        title: t.webinars.alreadyRegistered || "Already Registered",
        description: t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar.",
        variant: "default",
      })
      return
    }

    setIsRegistering(true)

    try {
      await axiosInstance.post(`/api/registration/webinars/${webinar.id}/register`, [])
      setIsRegistered(true)
      toast({
        title: t.webinars.registrationSuccess || "Registration Successful",
        description: t.webinars.successfullyRegistered || "You have successfully registered for this webinar.",
        variant: "default",
      })
    } catch (error: any) {
      console.error("Error registering for webinar:", error)

      if (error.response?.status === 400 && error.response?.data?.message?.includes("already registered")) {
        setIsAlreadyRegistered(true)
        setIsRegistered(true)
        toast({
          title: t.webinars.alreadyRegistered || "Already Registered",
          description: t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar.",
          variant: "default",
        })
      } else {
        toast({
          title: t.common.error || "Error",
          description:
            t.webinars.registrationError || "There was an error registering for this webinar. Please try again.",
          variant: "destructive",
        })
      }
    } finally {
      setIsRegistering(false)
    }
  }

  const openFormDialog = () => {
    if (isAlreadyRegistered) {
      toast({
        title: t.webinars.alreadyRegistered || "Already Registered",
        description: t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar.",
        variant: "default",
      })
      return
    }

    setFormDialogOpen(true)
    setFormValidationError("")
  }

  const handleFormSubmit = async () => {
    if (isAlreadyRegistered) {
      setFormDialogOpen(false)
      toast({
        title: t.webinars.alreadyRegistered || "Already Registered",
        description: t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar.",
        variant: "default",
      })
      return
    }

    const requiredQuestions = formQuestions.filter((q) => q.isRequired)
    const unansweredRequired = requiredQuestions.filter(
      (q) => !formResponses.some((r) => r.questionId === q.id && r.answer),
    )

    if (unansweredRequired.length > 0) {
      setFormValidationError(t.forms.pleaseAnswerAllRequired || "Please answer all required questions")
      return
    }

    setIsRegistering(true)
    setFormValidationError("")

    try {
      await axiosInstance.post(`/api/registration/webinars/${webinar.id}/register`, formResponses)
      setFormDialogOpen(false)
      setIsRegistered(true)
      toast({
        title: t.webinars.registrationSuccess || "Registration Successful",
        description: t.webinars.successfullyRegistered || "You have successfully registered for this webinar.",
        variant: "default",
      })
    } catch (error: any) {
      console.error("Error registering for webinar with responses:", error)

      if (error.response?.status === 400 && error.response?.data?.message?.includes("already registered")) {
        setIsAlreadyRegistered(true)
        setIsRegistered(true)
        setFormDialogOpen(false)
        toast({
          title: t.webinars.alreadyRegistered || "Already Registered",
          description: t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar.",
          variant: "default",
        })
      } else {
        setFormValidationError(t.common.errorOccurred || "An error occurred. Please try again.")
      }
    } finally {
      setIsRegistering(false)
    }
  }

  return (
    <div className="container py-8 md:py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          {t.common.backToDashboard || "Back to Dashboard"}
        </Link>
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-1 text-teal-600 hover:text-teal-800 hover:bg-teal-50"
        >
          <Share2 className="h-4 w-4" />
          {t.common.share}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="relative mb-6 aspect-video overflow-hidden rounded-lg shadow-lg">
            <Image
              src={imageError ? "/placeholder.svg?height=600&width=1200&query=webinar" : thumbnailUrl}
              alt={webinar.title}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
              priority
            />
            {displayStatus === "live" && (
              <div className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-3 py-1 text-sm font-medium text-white">
                {t.webinars.liveNow}
              </div>
            )}
          </div>

          <div className="mb-6">
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className="rounded-sm font-normal bg-indigo-100 text-indigo-700 border-indigo-200"
              >
                {categoryDisplay}
              </Badge>
              {tags.slice(0, 3).map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="rounded-sm font-normal bg-teal-100 text-teal-700 border-teal-200"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="mb-4 text-3xl font-bold text-gray-900">{webinar.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-indigo-500" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-indigo-500" />
                <span>{formattedTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4 text-indigo-500" />
                <span>
                  {attendeesCount} {t.webinars.registered}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-gray-800">{t.webinars.about}</h2>
            <p className="whitespace-pre-line text-gray-600">{webinar.description}</p>
          </div>

          {(webinar.speakerName || (webinar.experts && webinar.experts.length > 0)) && (
            <div className="mb-8">
              <h2 className="mb-4 text-xl font-semibold text-gray-800">{t.webinars.speakers}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {webinar.experts
                  ? webinar.experts.map((expert, index) => (
                      <Card
                        key={index}
                        className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-50 to-teal-50 hover:shadow-md transition-shadow"
                      >
                        {expert.image ? (
                          <Image
                            src={expert.image || "/placeholder.svg"}
                            alt={expert.name}
                            width={64}
                            height={64}
                            className="object-cover rounded-md"
                          />
                        ) : (
                          <div className="flex items-center justify-center w-16 h-16 bg-indigo-500 text-white font-medium text-lg">
                            {getInitials(expert.name)}
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900">{expert.name}</h3>
                          {expert.title && <p className="text-sm text-gray-600">{expert.title}</p>}
                          {expert.company && <p className="text-sm text-gray-600">{expert.company}</p>}
                        </div>
                      </Card>
                    ))
                  : webinar.speakerName && (
                      <Card className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-50 to-teal-50 hover:shadow-md transition-shadow">
                        {webinar.speakerImage ? (
                          <Image
                            src={webinar.speakerImage || "/placeholder.svg"}
                            alt={webinar.speakerName}
                            width={64}
                            height={64}
                            className="object-cover rounded-md"
                          />
                        ) : (
                          <div className="flex items-center justify-center w-16 h-16 bg-indigo-500 text-white font-medium text-lg">
                            {getInitials(webinar.speakerName)}
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900">{webinar.speakerName}</h3>
                          {webinar.speakerTitle && <p className="text-sm text-gray-600">{webinar.speakerTitle}</p>}
                          {webinar.speakerCompany && <p className="text-sm text-gray-600">{webinar.speakerCompany}</p>}
                        </div>
                      </Card>
                    )}
              </div>
            </div>
          )}

          {webinar.agenda && webinar.agenda.length > 0 && (
            <div className="mb-8">
              <h2 className="mb-3 text-xl font-semibold text-gray-800">{t.webinars.agenda}</h2>
              <ul className="space-y-2">
                {webinar.agenda.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="mt-1 h-4 w-4 text-teal-500" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {webinar.hostName && (
            <div className="mb-8">
              <h2 className="mb-3 text-xl font-semibold text-gray-800">{t.webinars.organizer}</h2>
              <div className="flex items-center gap-3">
                {webinar.hostLogo ? (
                  <Image
                    src={webinar.hostLogo || "/placeholder.svg"}
                    alt={webinar.hostName}
                    width={48}
                    height={48}
                    className="rounded-md"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-indigo-100 text-lg font-bold text-indigo-600">
                    {webinar.hostName.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900">{webinar.hostName}</p>
                  <p className="text-sm text-gray-600">{t.webinars.webinarHost}</p>
                </div>
              </div>
            </div>
          )}
        </div>


        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6 shadow-sm bg-gradient-to-b from-white to-gray-50">
            {isRegistered ? (
              <div className="flex flex-col items-center justify-center space-y-6 py-10 text-center">
                <div className="relative">
                  <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-green-200 to-teal-200"></div>
                  <div className="relative rounded-full bg-gradient-to-r from-green-100 to-teal-100 p-4">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {t.webinars.registrationSuccess || "Registration Successful!"}
                  </h3>
                  <p className="text-gray-600">
                    {t.webinars.successfullyRegistered ||
                      "You have successfully registered for this webinar. Check your email for confirmation details."}
                  </p>
                  <div className="mt-2 rounded-lg bg-indigo-50 p-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-indigo-500" />
                      <span className="font-medium">{formattedDate}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-indigo-500" />
                      <span className="font-medium">{formattedTime}</span>
                    </div>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-3 sm:flex-row">
                  <Link href={`/${locale}`} className="w-full">
                    <Button variant="outline" className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50">
                      {t.common.backToDashboard || "Back to Dashboard"}
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">{webinar.title}</h2>
                  <p className="mt-1 text-sm font-medium text-indigo-500">{daysText}</p>
                </div>

                <div className="mb-4 space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-indigo-500" />
                    <span className="text-gray-600">{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-indigo-500" />
                    <span className="text-gray-600">
                      {formattedTime} ({duration} {t.webinars.minutes || "minutes"})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-indigo-500" />
                    <span className="text-gray-600">
                      {attendeesCount} {t.webinars.peopleRegistered || "people registered"}
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-teal-500" />
                    <span className="text-gray-600">{t.webinars.onlineEvent || "Online event"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-teal-500" />
                    <span className="text-gray-600">{t.webinars.qaSession || "Q&A session"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-teal-500" />
                    <span className="text-gray-600">{t.webinars.replayAvailable || "Replay available"}</span>
                  </div>
                </div>

                {isCheckingRegistration ? (
                  <Button disabled className="w-full bg-gray-200 text-gray-600">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t.common.loading || "Loading..."}
                  </Button>
                ) : isAlreadyRegistered ? (
                  <div className="space-y-3">
                    <Button disabled className="w-full bg-gray-400 hover:bg-gray-400 cursor-not-allowed" size="lg">
                      {t.webinars.alreadyRegistered || "Already Registered"}
                    </Button>
                    <p className="text-center text-sm text-amber-600">
                      {t.webinars.alreadyRegisteredMessage || "You are already registered for this webinar."}
                    </p>
                  </div>
                ) : isLoadingForms ? (
                  <Button disabled className="w-full bg-gray-200 text-gray-600">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t.common.loading || "Loading..."}
                  </Button>
                ) : (
                  <Button
                    className="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:from-indigo-600 hover:to-teal-600 transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg"
                    size="lg"
                    onClick={hasForms ? openFormDialog : handleDirectRegister}
                    disabled={isRegistering}
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t.common.processing || "Processing..."}
                      </>
                    ) : (
                      <>
                        {t.webinars.registerNow || "Register Now"}
                        <span className="ml-1 text-xs">({t.webinars.free || "Free"})</span>
                      </>
                    )}
                  </Button>
                )}

                <p className="mt-3 text-center text-xs text-gray-500">
                  {t.webinars.termsNotice ||
                    "By registering, you agree to our terms and privacy policy. You may receive emails about this and future events."}
                </p>
              </>
            )}
          </div>
        </div>
      </div>


      <Dialog open={formDialogOpen} onOpenChange={setFormDialogOpen}>
        <DialogContent className="sm:max-w-[650px] max-h-[85vh] overflow-y-auto p-0 bg-gradient-to-b from-white to-gray-50">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-gradient-to-r from-indigo-50 to-teal-50 p-4 backdrop-blur-sm">
            <DialogTitle className="text-xl font-semibold text-gray-900">
              {t.webinars.registrationForm || "Registration Form"}
            </DialogTitle>
            <button
              onClick={() => setFormDialogOpen(false)}
              className="rounded-full p-2 text-gray-600 transition-colors hover:bg-indigo-100 hover:text-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <div className="p-6">
            <div className="mb-6 rounded-lg bg-indigo-50 p-4 text-sm">
              <p className="font-medium text-indigo-600">
                {t.webinars.aboutToRegister || "You're about to register for:"}
              </p>
              <h3 className="mt-1 text-base font-semibold text-gray-900">{webinar.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-indigo-500" />
                  <span>{formattedTime}</span>
                </div>
              </div>
            </div>

            {formValidationError && (
              <div className="mb-6 flex items-center gap-2 rounded-md bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle className="h-5 w-5" />
                <p>{formValidationError}</p>
              </div>
            )}

            <div className="mb-4">
              <h4 className="text-base font-medium text-gray-800">
                {t.webinars.pleaseCompleteForm || "Please complete the following form to register for the webinar."}
              </h4>
              <p className="mt-1 text-sm text-gray-600">
                {t.webinars.allFieldsMarked || "All fields marked with an asterisk (*) are required."}
              </p>
            </div>

            <WebinarFormQuestions questions={formQuestions} onResponseChange={handleResponseChange} locale={locale} />
          </div>

          <div className="sticky bottom-0 z-10 flex flex-col-reverse items-center justify-between gap-2 border-t bg-gradient-to-r from-indigo-50 to-teal-50 p-4 backdrop-blur-sm sm:flex-row">
            <Button
              variant="outline"
              onClick={() => setFormDialogOpen(false)}
              className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              {t.common.cancel || "Cancel"}
            </Button>
            <Button
              onClick={handleFormSubmit}
              disabled={isRegistering}
              className="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:from-indigo-600 hover:to-teal-600 sm:w-auto"
            >
              {isRegistering ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.common.processing || "Processing..."}
                </>
              ) : (
                t.webinars.submitRegistration || "Submit Registration"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
