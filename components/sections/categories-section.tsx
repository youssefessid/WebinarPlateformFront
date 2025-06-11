"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import type { Locale } from "@/types/locale"
import type { Category, Subcategory } from "@/types/category"
import { getTranslations } from "@/lib/translations"
import { fetchAllCategories, fetchSubcategoriesByCategoryId } from "@/services/category-service"
import { Code, LineChart, Megaphone, Palette, Briefcase, Clock, Layers } from "lucide-react"
import { motion } from "framer-motion"
import { Skeleton } from "@/components/ui/skeleton"

export function CategoriesSection({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingSubcategories, setLoadingSubcategories] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const categoryIcons: Record<string, React.ReactNode> = {
    default: <Layers className="h-8 w-8 text-teal-600" />,
    development: <Code className="h-8 w-8 text-teal-600" />,
    business: <Briefcase className="h-8 w-8 text-teal-600" />,
    marketing: <Megaphone className="h-8 w-8 text-teal-600" />,
    design: <Palette className="h-8 w-8 text-teal-600" />,
    analytics: <LineChart className="h-8 w-8 text-teal-600" />,
    productivity: <Clock className="h-8 w-8 text-teal-600" />,
  }

  useEffect(() => {
    const loadCategories = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchAllCategories()
        if (Array.isArray(data)) {
          setCategories(data)
          if (data.length > 0) {
            setSelectedCategory(data[0].id)
            loadSubcategories(data[0].id)
          }
        } else {
          console.error("Received non-array data for categories:", data)
          setCategories([])
          setError(t.common.error || "Failed to load categories. Received invalid data format.")
        }
      } catch (error) {
        console.error("Error loading categories:", error)
        setCategories([])
        setError(t.common.error || "Failed to load categories. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  const loadSubcategories = async (categoryId: number) => {
    setLoadingSubcategories(true)
    try {
      const data = await fetchSubcategoriesByCategoryId(categoryId)
      setSubcategories(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error(`Error loading subcategories for category ${categoryId}:`, error)
      setSubcategories([])
    } finally {
      setLoadingSubcategories(false)
    }
  }

  const handleCategoryClick = (categoryId: number) => {
    setSelectedCategory(categoryId)
    loadSubcategories(categoryId)
  }

  const getCategoryIcon = (categoryName: string) => {
    const key = categoryName.toLowerCase().replace(/\s+/g, "")
    return categoryIcons[key] || categoryIcons.default
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20, rotate: 2 },
    show: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  }

  if (loading) {
    return (
      <section className="container px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <Skeleton className="h-10 w-64 mx-auto mb-4" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-36 w-full rounded-lg" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="container px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.navigation.categories}</h2>
          <p className="mt-2 text-red-600">{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container px-4 py-8 md:py-12">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.navigation.categories}</h2>
        <p className="mt-2 text-gray-600">
          {t.categories.description || "Explore webinars across different professional domains"}
        </p>
      </motion.div>

      {categories.length > 0 ? (
        <motion.div
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={item}
              whileHover={{
                scale: 1.03,
                rotate: 0.5,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-lg border bg-white p-4 shadow-sm transition-all hover:shadow-lg cursor-pointer ${
                selectedCategory === category.id ? "ring-2 ring-teal-500" : ""
              }`}
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  className="mb-3 rounded-full bg-teal-50 p-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {getCategoryIcon(category.name)}
                </motion.div>
                <h3 className="text-base font-semibold text-gray-800">{category.name}</h3>
                {selectedCategory === category.id && !loadingSubcategories && subcategories.length > 0 && (
                  <motion.div
                    className="mt-3 flex flex-wrap justify-center gap-1.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, staggerChildren: 0.05 }}
                  >
                    {subcategories.map((subcategory) => (
                      <motion.div
                        key={subcategory.id}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Link
                          href={`/${locale}/webinars?subcategory=${subcategory.id}`}
                          className="inline-flex items-center rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700 hover:bg-teal-100 transition-colors"
                        >
                          {subcategory.name}
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
                {selectedCategory === category.id && loadingSubcategories && (
                  <div className="mt-3 flex justify-center">
                    <Skeleton className="h-5 w-20" />
                  </div>
                )}
              </div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-teal-50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">{t.categories.noCategories || "No categories available at the moment."}</p>
        </div>
      )}
    </section>
  )
}
