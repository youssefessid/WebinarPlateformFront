import type { Locale } from "@/types/locale"
import { HeroSection } from "@/components/sections/hero-section"
import { UpcomingWebinars } from "@/components/sections/upcoming-webinars"
import { RecentReplays } from "@/components/sections/recent-replays"
import { CategoriesSection } from "@/components/sections/categories-section"
import { Newsletter } from "@/components/sections/newsletter"

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params; 

  return (
    <div className="space-y-16 pb-16">
      <HeroSection locale={locale} />
      <UpcomingWebinars locale={locale} />
      <CategoriesSection locale={locale} />
      <RecentReplays locale={locale} />
      <Newsletter locale={locale} />
    </div>
  )
}