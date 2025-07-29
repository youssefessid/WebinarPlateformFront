import type { Locale } from "@/types/locale"
import { SignInForm } from "@/components/auth/sign-in-form"
import { AuthGuard } from "@/components/auth/auth-guard"
import { getTranslations } from "@/lib/translations"

export default async function SignInPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const t = await getTranslations(locale)

  return (
    <AuthGuard redirectIfAuthenticated={false}>
      <div className="container flex h-screen w-screen flex-col items-center justify-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">{t.auth.signIn.title}</h1>
            <p className="text-sm text-muted-foreground">{t.auth.signIn.description}</p>
          </div>
          <SignInForm locale={locale} />
        </div>
      </div>
    </AuthGuard>
  )
}
