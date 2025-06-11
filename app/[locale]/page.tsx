import { HeroSection } from "@/components/sections/hero-section"
import { CategoriesSection } from "@/components/sections/categories-section"
import { UpcomingWebinars } from "@/components/sections/upcoming-webinars"
import { Newsletter } from "@/components/sections/newsletter"
import type { Locale } from "@/types/locale"

export default async function Home({ params }: { params: { locale: Locale } }) {
  const { locale } = await params

  return (
    <main>
      <HeroSection locale={locale} />
      <UpcomingWebinars locale={locale} showOnlyLatest={true} />
      <CategoriesSection locale={locale} />
      <Newsletter locale={locale} />
    </main>
  )
}
