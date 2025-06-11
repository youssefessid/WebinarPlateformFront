"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { getTranslations } from "@/lib/translations"
import { motion } from "framer-motion"
import { AlertCircle } from "lucide-react"
import type { Locale } from "@/types/locale"

interface Question {
  id: string
  text: string
  type: string
  questionType?: string
  required: boolean
  isRequired?: boolean
  options?: string[]
  description?: string
}

interface WebinarFormQuestionsProps {
  questions: Question[]
  onResponseChange: (questionId: string, answer: string) => void
  locale: Locale
}

export function WebinarFormQuestions({ questions, onResponseChange, locale }: WebinarFormQuestionsProps) {
  const t = getTranslations(locale) || {
    forms: {
      typingPlaceholder: "Type your answer here...",
      selectOption: "Select an option",
      fieldRequired: "This field is required",
    },
  }
  const [responses, setResponses] = useState<Record<string, string>>({})
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleChange = (questionId: string, value: string) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }))
    onResponseChange(questionId, value)
  }

  if (!questions || questions.length === 0) {
    return null
  }

  const normalizedQuestions = questions.map((question) => ({
    ...question,
    type: question.type || question.questionType || "TEXT",
    required: question.required || question.isRequired || false,
  }))

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div className="space-y-8" initial="hidden" animate="visible" variants={containerVariants}>
      {normalizedQuestions.map((question, idx) => (
        <motion.div
          key={question.id}
          className={`rounded-lg border p-5 transition-all ${
            focusedField === question.id ? "border-primary shadow-sm bg-primary/5" : "border-border"
          }`}
          variants={itemVariants}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-medium">
                    {question.text}
                    {question.required && <span className="ml-1 text-rose-500">*</span>}
                  </h3>
                </div>
                {question.description && (
                  <p className="mt-1 pl-8 text-sm text-muted-foreground">{question.description}</p>
                )}
              </div>
            </div>

            <div className="pl-8">
              {(question.type === "TEXT" || question.questionType === "TEXT") && (
                <Textarea
                  placeholder={t.webinars.registration.forms.typingPlaceholder}
                  onChange={(e) => handleChange(question.id, e.target.value)}
                  value={responses[question.id] || ""}
                  rows={4}
                  className="w-full transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                  id={`question-${question.id}`}
                  aria-required={question.required}
                  onFocus={() => setFocusedField(question.id)}
                  onBlur={() => setFocusedField(null)}
                />
              )}

              {(question.type === "MULTIPLE_CHOICE" ||
                question.questionType === "MULTIPLE_CHOICE" ||
                question.type === "CHECKBOX" ||
                question.questionType === "CHECKBOX") &&
                question.options && (
                  <RadioGroup
                    onValueChange={(value) => handleChange(question.id, value)}
                    value={responses[question.id] || ""}
                    className="space-y-3"
                    onFocus={() => setFocusedField(question.id)}
                    onBlur={() => setFocusedField(null)}
                  >
                    {question.options.map((option, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 rounded-md border border-transparent p-2 transition-all hover:border-border hover:bg-accent"
                      >
                        <RadioGroupItem value={option} id={`${question.id}-option-${index}`} className="text-primary" />
                        <Label
                          htmlFor={`${question.id}-option-${index}`}
                          className="w-full cursor-pointer text-base font-normal"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

              {!["TEXT", "MULTIPLE_CHOICE", "CHECKBOX"].includes(question.type) &&
                !["TEXT", "MULTIPLE_CHOICE", "CHECKBOX"].includes(question.questionType || "") && (
                  <Textarea
                    placeholder={t.webinars.registration.forms.typingPlaceholder}
                    onChange={(e) => handleChange(question.id, e.target.value)}
                    value={responses[question.id] || ""}
                    className="w-full transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    id={`question-${question.id}`}
                    aria-required={question.required}
                    onFocus={() => setFocusedField(question.id)}
                    onBlur={() => setFocusedField(null)}
                  />
                )}

              {question.required && !responses[question.id] && (
                <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <span></span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
