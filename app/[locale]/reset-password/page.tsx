import type { Locale } from "@/types/locale"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import { getTranslations } from "@/lib/translations"

export default async function ResetPasswordPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ token?: string }>
}) {
  const { locale } = await params
  const { token } = await searchParams
  const t = getTranslations(locale)

  console.log("Reset password page loaded with token:", token ? "Token present" : "No token")

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">{t.auth.resetPassword.title}</h1>
          <p className="text-sm text-muted-foreground">{t.auth.resetPassword.description}</p>
        </div>
        <ResetPasswordForm locale={locale} token={token || ""} />
      </div>
    </div>
  )
}
