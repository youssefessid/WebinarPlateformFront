"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { getTranslations } from "@/lib/translations"
import type { Locale } from "@/types/locale"

interface WebinarRegistrationFormProps {
  webinarId: string
  onSuccess: () => void
  locale: Locale
}

export function WebinarRegistrationForm({ webinarId, onSuccess, locale }: WebinarRegistrationFormProps) {
  const t = getTranslations(locale)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const formSchema = z.object({
    firstName: z.string().min(2, {
      message: t.forms.firstNameRequired,
    }),
    lastName: z.string().min(2, {
      message: t.forms.lastNameRequired,
    }),
    email: z.string().email({
      message: t.forms.validEmail,
    }),
    company: z.string().optional(),
    jobTitle: z.string().optional(),
    marketingConsent: z.boolean().optional(),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      jobTitle: "",
      marketingConsent: false,
    },
  })


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Registration values:", values)
      onSuccess()
    } catch (error) {
      console.error("Registration error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.firstName}</FormLabel>
              <FormControl>
                <Input placeholder={t.forms.firstNamePlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.lastName}</FormLabel>
              <FormControl>
                <Input placeholder={t.forms.lastNamePlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.email}</FormLabel>
              <FormControl>
                <Input placeholder={t.forms.emailPlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.company}</FormLabel>
              <FormControl>
                <Input placeholder={t.forms.companyPlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="jobTitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.forms.jobTitle}</FormLabel>
              <FormControl>
                <Input placeholder={t.forms.jobTitlePlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="marketingConsent"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-normal">{t.forms.marketingConsent}</FormLabel>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? t.common.submitting : t.webinars.registerNow}
        </Button>
      </form>
    </Form>
  )
}
