"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { fetchAllCategories } from "@/services/category-service"
import type { Category } from "@/types/category"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"

interface WebinarFiltersProps {
  locale?: Locale
}

export function WebinarFilters({ locale = "en" }: WebinarFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = getTranslations(locale)

  const [categories, setCategories] = useState<Category[]>([])
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [categoryError, setCategoryError] = useState<string | null>(null)

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])

  
  const statusOptions = [
    { value: "past", label: t.webinars.past },
    { value: "today", label: t.webinars.today },
    { value: "upcoming", label: t.webinars.upcoming },
  ]

  useEffect(() => {
    const loadCategories = async () => {
      setLoadingCategories(true)
      setCategoryError(null)
      try {
        const data = await fetchAllCategories()
        setCategories(data)
      } catch (error) {
        console.error("Error loading categories:", error)
        setCategoryError(t.common.error)
      } finally {
        setLoadingCategories(false)
      }
    }

    loadCategories()
  }, [t.common.error])

  useEffect(() => {
    const categoryParam = searchParams.get("category")
    const statusParam = searchParams.get("status")

    if (categoryParam) {
      setSelectedCategories(categoryParam.split(","))
    }

    if (statusParam) {
      setSelectedStatuses(statusParam.split(","))
    }
  }, [searchParams])

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())

    if (selectedCategories.length > 0) {
      params.set("category", selectedCategories.join(","))
    } else {
      params.delete("category")
    }

    if (selectedStatuses.length > 0) {
      params.set("status", selectedStatuses.join(","))
    } else {
      params.delete("status")
    }

    router.push(`?${params.toString()}`)
  }, [selectedCategories, selectedStatuses, router, searchParams])

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedStatuses([])
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const toggleStatus = (status: string) => {
    setSelectedStatuses((prev) => (prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]))
  }

  const activeFilterCount = selectedCategories.length + selectedStatuses.length

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{t.common.filters}</h3>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-xs">
            {t.common.clearAll}
          </Button>
        )}
      </div>

      {activeFilterCount > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">{t.common.activeFilters}</h4>
          <div className="flex flex-wrap gap-2">
            {selectedCategories.map((categoryId) => {
              const category = categories.find((c) => c.id.toString() === categoryId)
              return category ? (
                <div
                  key={`selected-${categoryId}`}
                  className="flex items-center gap-1 bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs"
                >
                  <span>{category.name}</span>
                  <button onClick={() => toggleCategory(categoryId)} className="text-teal-600 hover:text-teal-800">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : null
            })}

            {selectedStatuses.map((status) => {
              const statusOption = statusOptions.find((s) => s.value === status)
              return statusOption ? (
                <div
                  key={`selected-${status}`}
                  className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                >
                  <span>{statusOption.label}</span>
                  <button onClick={() => toggleStatus(status)} className="text-blue-600 hover:text-blue-800">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : null
            })}
          </div>
        </div>
      )}

      <Separator />

      <Card>
        <CardHeader className="py-4 px-4">
          <CardTitle className="text-sm font-medium">{t.navigation.categories}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 py-2 px-4">
          {loadingCategories ? (
            Array(5)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-4 w-full rounded" />
                </div>
              ))
          ) : categoryError ? (
            <p className="text-sm text-red-500">{categoryError}</p>
          ) : categories.length === 0 ? (
            <p className="text-sm text-gray-500">{t.categories.noCategories}</p>
          ) : (
            categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.id.toString())}
                  onCheckedChange={() => toggleCategory(category.id.toString())}
                />
                <label
                  htmlFor={`category-${category.id}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {category.name}
                </label>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Date-based Status Filter */}
      <Card>
        <CardHeader className="py-4 px-4">
          <CardTitle className="text-sm font-medium">{t.common.date}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 py-2 px-4">
          {statusOptions.map((status) => (
            <div key={status.value} className="flex items-center space-x-2">
              <Checkbox
                id={`status-${status.value}`}
                checked={selectedStatuses.includes(status.value)}
                onCheckedChange={() => toggleStatus(status.value)}
              />
              <label
                htmlFor={`status-${status.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {status.label}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
