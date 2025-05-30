import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Logo } from "@/components/ui/logo"

export function Footer({ locale }: { locale: Locale | undefined }) {
  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)

  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-8 md:px-6 md:py-10 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="flex flex-col gap-1">
            <Link href={`/${validLocale}`} className="flex items-center gap-2">
              <Logo className="h-8 w-8" />
              <span className="font-bold">{t.common.webinova}</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">{t.common.tagline}</p>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{t.footer.company}</h3>
            <nav className="flex flex-col gap-1">
              <Link href={`/${validLocale}/about`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.about}
              </Link>
              <Link href={`/${validLocale}/careers`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.careers}
              </Link>
              <Link href={`/${validLocale}/press`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.press}
              </Link>
              <Link href={`/${validLocale}/contact`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.contact}
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{t.webinars.title}</h3>
            <nav className="flex flex-col gap-1">
              {Object.entries(t.webinars.categories)
                .slice(0, 4)
                .map(([key, value]) => (
                  <Link
                    key={key}
                    href={`/${validLocale}/webinars?category=${key}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {value}
                  </Link>
                ))}
            </nav>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{t.footer.legal}</h3>
            <nav className="flex flex-col gap-1">
              <Link href={`/${validLocale}/terms`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.terms}
              </Link>
              <Link href={`/${validLocale}/privacy`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.privacy}
              </Link>
              <Link href={`/${validLocale}/cookies`} className="text-sm text-muted-foreground hover:text-foreground">
                {t.footer.cookies}
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2 md:col-span-1">
            <h3 className="font-semibold">{t.newsletter.title}</h3>
            <p className="text-sm text-muted-foreground">{t.newsletter.description}</p>
            <form className="flex flex-col gap-1">
              <input
                type="email"
                placeholder={t.newsletter.placeholder}
                className="h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                required
              />
              <button
                type="submit"
                className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                {t.newsletter.button}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t pt-4">
          <p className="text-center text-sm text-muted-foreground text-pink-500">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
