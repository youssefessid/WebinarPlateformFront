import type { Locale } from "@/types/locale"
import { SignUpForm } from "@/components/auth/sign-up-form"
import { AuthGuard } from "@/components/auth/auth-guard"
import { getTranslations } from "@/lib/translations"

export default async function SignUpPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = await getTranslations(locale)

  return (
    <AuthGuard redirectIfAuthenticated={true}>
      <div className="container flex h-screen w-screen flex-col items-center justify-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-pink-500">{t.auth.signUp.title}</h1>
            <p className="text-sm text-muted-foreground">{t.auth.signUp.description}</p>
          </div>
          <SignUpForm locale={locale} />
        </div>
      </div>
    </AuthGuard>
  )
}
