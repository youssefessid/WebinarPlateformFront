import type { Locale } from "@/types/locale"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { getTranslations } from "@/lib/translations"

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params; 
  const t = getTranslations(locale)

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">{t.auth.forgotPassword}</h1>
          <p className="text-sm text-muted-foreground"> Enter your email to reset your password</p>
        </div>
        <ForgotPasswordForm locale={locale} />
      </div>
    </div>
  )
}