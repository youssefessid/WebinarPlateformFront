import Link from "next/link"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Code, LineChart, Megaphone, Palette, Briefcase, Clock } from "lucide-react"

export function Categories({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  const categories = [
    {
      id: "development",
      name: t.webinars.categories.development,
      icon: <Code className="h-10 w-10 text-primary" />,
      description: "Web, mobile, and software development topics",
    },
    {
      id: "marketing",
      name: t.webinars.categories.marketing,
      icon: <Megaphone className="h-10 w-10 text-primary" />,
      description: "Digital marketing, SEO, and social media strategies",
    },
    {
      id: "design",
      name: t.webinars.categories.design,
      icon: <Palette className="h-10 w-10 text-primary" />,
      description: "UI/UX design, graphic design, and creative processes",
    },
    {
      id: "business",
      name: t.webinars.categories.business,
      icon: <Briefcase className="h-10 w-10 text-primary" />,
      description: "Business strategy, entrepreneurship, and management",
    },
    {
      id: "productivity",
      name: t.webinars.categories.productivity,
      icon: <Clock className="h-10 w-10 text-primary" />,
      description: "Time management, workflow optimization, and tools",
    },
    {
      id: "data",
      name: t.webinars.categories.data,
      icon: <LineChart className="h-10 w-10 text-primary" />,
      description: "Data science, analytics, and visualization",
    },
  ]
//
  return (
    <section className="container px-4 py-8 md:py-12">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.nav.categories}</h2>
        <p className="mt-2 text-muted-foreground">Explore webinars across different professional domains</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${locale}/webinars?category=${category.id}`}
            className="group relative overflow-hidden rounded-lg border bg-background p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">{category.icon}</div>
              <h3 className="text-lg font-semibold">{category.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </section>
  )
}
