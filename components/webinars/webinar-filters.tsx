"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import type { Locale } from "@/types/locale"
import type { Category } from "@/types/category"
import { getTranslations } from "@/lib/translations"
import { fetchAllCategories } from "@/services/category-service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Search, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function WebinarFilters({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)
  const router = useRouter()
  const searchParams = useSearchParams()

  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [selectedCategories, setSelectedCategories] = useState<string[]>(searchParams.get("category")?.split(",") || [])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(searchParams.get("status")?.split(",") || [])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(searchParams.get("language")?.split(",") || [])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadCategories = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchAllCategories()
        setCategories(data)
      } catch (err) {
        console.error("Error loading categories:", err)
        setError("Failed to load categories. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    applyFilters()
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((c) => c !== categoryId) : [...prev, categoryId],
    )
  }

  const toggleStatus = (status: string) => {
    setSelectedStatuses((prev) => (prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]))
  }

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) => (prev.includes(language) ? prev.filter((l) => l !== language) : [...prev, language]))
  }

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (search) {
      params.set("search", search)
    }

    if (selectedCategories.length > 0) {
      params.set("category", selectedCategories.join(","))
    }

    if (selectedStatuses.length > 0) {
      params.set("status", selectedStatuses.join(","))
    }

    if (selectedLanguages.length > 0) {
      params.set("language", selectedLanguages.join(","))
    }

    router.push(`/${locale}/webinars?${params.toString()}`)
  }

  const clearFilters = () => {
    setSearch("")
    setSelectedCategories([])
    setSelectedStatuses([])
    setSelectedLanguages([])
    router.push(`/${locale}/webinars`)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>{t.webinars.search}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="relative">
            <Input
              type="search"
              placeholder={t.webinars.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-8"
            />
            <Button type="submit" size="icon" variant="ghost" className="absolute right-0 top-0">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>{t.webinars.filterByCategory}</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            {loading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : categories.length > 0 ? (
              categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={selectedCategories.includes(category.id.toString())}
                    onCheckedChange={() => toggleCategory(category.id.toString())}
                  />
                  <Label htmlFor={`category-${category.id}`}>{category.name}</Label>
                </div>
              ))
            ) : (
              <div className="text-sm text-muted-foreground py-2">No categories available</div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>{t.webinars.filterByStatus}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="status-upcoming"
                checked={selectedStatuses.includes("upcoming")}
                onCheckedChange={() => toggleStatus("upcoming")}
              />
              <Label htmlFor="status-upcoming">{t.webinars.upcoming}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="status-live"
                checked={selectedStatuses.includes("live")}
                onCheckedChange={() => toggleStatus("live")}
              />
              <Label htmlFor="status-live">{t.webinars.live}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="status-replay"
                checked={selectedStatuses.includes("replay")}
                onCheckedChange={() => toggleStatus("replay")}
              />
              <Label htmlFor="status-replay">{t.webinars.replays}</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>{t.webinars.filterByLanguage}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="language-en"
                checked={selectedLanguages.includes("en")}
                onCheckedChange={() => toggleLanguage("en")}
              />
              <Label htmlFor="language-en">English</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="language-fr"
                checked={selectedLanguages.includes("fr")}
                onCheckedChange={() => toggleLanguage("fr")}
              />
              <Label htmlFor="language-fr">Français</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="language-both"
                checked={selectedLanguages.includes("both")}
                onCheckedChange={() => toggleLanguage("both")}
              />
              <Label htmlFor="language-both">Both / Les deux</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <Button onClick={applyFilters}>{t.common.submit}</Button>
        <Button variant="outline" onClick={clearFilters}>
          {t.common.cancel}
        </Button>
      </div>
    </div>
  )
}
