"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"
import type { Category } from "@/types/category"
import { getTranslations } from "@/lib/translations"
import { fetchCategoriesForHeader } from "@/services/category-service"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function CategoriesDropdown({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true)
        const data = await fetchCategoriesForHeader()
        console.log("Categories loaded:", data)
        setCategories(data)
        if (data.length > 0) {
          setActiveCategory(data[0])
        }
      } catch (error) {
        console.error("Error loading categories for header:", error)
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  const handleCategoryClick = (categoryId: number) => {
    setOpen(false)
    router.push(`/${locale}/webinars?category=${categoryId}`)
  }

  const handleSubcategoryClick = (subcategoryId: number) => {
    setOpen(false)
    router.push(`/${locale}/webinars?subcategory=${subcategoryId}`)
  }

  const handleViewAllClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault()
    setOpen(false)
    router.push(path)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
        >
          {t.nav.categories}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[800px] p-0" align="start">
        {loading ? (
          <div className="p-6 text-center">
            <p>Loading categories...</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="p-6 text-center">
            <p>No categories available</p>
          </div>
        ) : (
          <div className="flex">
            <div className="w-1/3 border-r bg-muted/30 py-4">
              <div className="px-4 pb-4">
                <Link
                  href={`/${locale}/categories`}
                  className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  onClick={(e) => handleViewAllClick(e, `/${locale}/categories`)}
                >
                  {t.webinars.viewAllCategories} <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="space-y-1">
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      className={cn(
                        "flex w-full items-center justify-between px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                        activeCategory?.id === category.id && "bg-accent text-accent-foreground",
                      )}
                      onMouseEnter={() => setActiveCategory(category)}
                      onClick={() => handleCategoryClick(category.id)}
                    >
                      <span>{category.name}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-2/3 p-6">
              {activeCategory && (
                <>
                  <h3 className="mb-4 text-lg font-medium text-primary">{activeCategory.name}</h3>
                  <ul className="grid gap-3">
                    {activeCategory.subcategories && activeCategory.subcategories.length > 0 ? (
                      activeCategory.subcategories.map((subcategory) => (
                        <li key={subcategory.id}>
                          <button
                            className="block text-sm hover:text-primary text-left"
                            onClick={() => handleSubcategoryClick(subcategory.id)}
                          >
                            {subcategory.name}
                          </button>
                        </li>
                      ))
                    ) : (
                      <li className="text-sm text-muted-foreground">No subcategories available</li>
                    )}
                  </ul>
                  <div className="mt-6 pt-6 border-t">
                    <Link
                      href={`/${locale}/webinars?category=${activeCategory.id}`}
                      className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      onClick={(e) => handleViewAllClick(e, `/${locale}/webinars?category=${activeCategory.id}`)}
                    >
                      {t.common.viewAll} <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
