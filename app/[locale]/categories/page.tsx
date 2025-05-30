import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { CategoriesSection } from "@/components/sections/categories-section"

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params;
  const t = getTranslations(locale)

  return (
    <div className="container py-10">
      <h1 className="mb-8 text-3xl font-bold">{t.nav.categories}</h1>
      <CategoriesSection locale={locale} />
    </div>
  )
}