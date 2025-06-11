import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { CategoriesSection } from "@/components/sections/categories-section"

export default async function CategoriesPage({ params }: { params: { locale: Locale } }) {
  const { locale } = await params

  return (
    <div className="container mx-auto py-8">
      <CategoriesSection locale={locale} />
    </div>
  )
}


