"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type { Locale } from "@/types/locale"
import { getTranslations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { UserAvatar } from "@/components/ui/user-avatar"
import { Logo } from "@/components/ui/logo"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useAuth } from "@/components/providers/auth-provider"
import { Search, Menu, Globe, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { CategoriesDropdown } from "@/components/layout/categories-dropdown"
import type { Category } from "@/types/category"
import { fetchCategoriesForHeader } from "@/services/category-service"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Header({ locale }: { locale: Locale | undefined }) {
  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)
  const pathname = usePathname()
  const router = useRouter()
  const { user, signOut } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/${validLocale}/webinars?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const switchLanguage = (newLocale: Locale) => {
    const currentPath = pathname?.split("/").slice(2).join("/") || ""
    router.push(`/${newLocale}/${currentPath}`)
  }

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true)
        const data = await fetchCategoriesForHeader()
        setCategories(data)
      } catch (error) {
        console.error("Error loading categories for mobile menu:", error)
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href={`/${validLocale}`} className="flex items-center space-x-2">
            <Logo />
            <span className="hidden font-bold sm:inline-block">
              <span className="text-primary">Web</span>
              <span className="text-secondary">inova</span>
            </span>
          </Link>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href={`/${validLocale}`} legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    {t.nav.home}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href={`/${validLocale}/webinars`} legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    {t.nav.webinars}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <CategoriesDropdown locale={validLocale} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden md:flex relative w-60">
            <Input
              type="search"
              placeholder={t.common.search}
              className="pr-8 rounded-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </form>

          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Globe className="h-5 w-5" />
                <span className="sr-only">{t.common.language}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => switchLanguage("en")}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchLanguage("fr")}>Français</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <UserAvatar user={user} size="sm" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/${validLocale}/profile`}>{t.nav.profile}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/${validLocale}/profile/webinars`}>{t.profile.myWebinars}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={signOut}>{t.nav.signOut}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button variant="ghost" asChild className="rounded-full">
                <Link href={`/${validLocale}/sign-in`}>{t.nav.signIn}</Link>
              </Button>
              <Button asChild className="rounded-full">
                <Link href={`/${validLocale}/sign-up`}>{t.nav.signUp}</Link>
              </Button>
            </div>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 py-6">
                <div className="space-y-3">
                  <Link
                    href={`/${validLocale}`}
                    className="block text-base font-medium transition-colors hover:text-primary"
                  >
                    {t.nav.home}
                  </Link>
                  <Link
                    href={`/${validLocale}/webinars`}
                    className="block text-base font-medium transition-colors hover:text-primary"
                  >
                    {t.nav.webinars}
                  </Link>
                  <div className="pt-3 border-t">
                    <p className="font-medium mb-2">{t.nav.categories}</p>
                    <Accordion type="single" collapsible className="w-full">
                      {loading ? (
                        <p className="text-sm text-muted-foreground py-2">Loading categories...</p>
                      ) : categories.length > 0 ? (
                        categories.map((category) => (
                          <AccordionItem key={category.id} value={`category-${category.id}`}>
                            <AccordionTrigger className="text-sm py-2">{category.name}</AccordionTrigger>
                            <AccordionContent>
                              <div className="pl-4 space-y-2">
                                {category.subcategories && category.subcategories.length > 0 ? (
                                  category.subcategories.map((subcategory) => (
                                    <Link
                                      key={subcategory.id}
                                      href={`/${validLocale}/webinars?subcategory=${subcategory.id}`}
                                      className="block py-1 text-sm transition-colors hover:text-primary"
                                    >
                                      {subcategory.name}
                                    </Link>
                                  ))
                                ) : (
                                  <p className="text-sm text-muted-foreground">No subcategories available</p>
                                )}
                                <Link
                                  href={`/${validLocale}/webinars?category=${category.id}`}
                                  className="flex items-center gap-1 text-sm font-medium text-primary hover:underline pt-2"
                                >
                                  {t.common.viewAll} <ChevronRight className="h-4 w-4" />
                                </Link>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground py-2">No categories available</p>
                      )}
                    </Accordion>
                  </div>
                </div>

                <div className="space-y-3">
                  {user ? (
                    <>
                      <div className="flex items-center gap-3 mb-4">
                        <UserAvatar user={user} size="sm" />
                        <div>
                          <p className="font-medium">{`${user.firstName} ${user.lastName}`}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <Link
                        href={`/${validLocale}/profile`}
                        className="block text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.nav.profile}
                      </Link>
                      <Link
                        href={`/${validLocale}/profile/webinars`}
                        className="block text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.profile.myWebinars}
                      </Link>
                      <button
                        onClick={signOut}
                        className="block w-full text-left text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.nav.signOut}
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href={`/${validLocale}/sign-in`}
                        className="block text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.nav.signIn}
                      </Link>
                      <Link href={`/${validLocale}/sign-up`} className="w-full">
                        <Button className="w-full rounded-full">{t.nav.signUp}</Button>
                      </Link>
                    </>
                  )}
                </div>

                <form onSubmit={handleSearch} className="relative">
                  <Input
                    type="search"
                    placeholder={t.common.search}
                    className="pr-8 rounded-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button type="submit" size="icon" variant="ghost" className="absolute right-0 top-0">
                    <Search className="h-4 w-4" />
                  </Button>
                </form>

                <div className="border-t pt-4">
                  <p className="font-medium mb-2">{t.common.language}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={validLocale === "en" ? "default" : "outline"}
                      onClick={() => switchLanguage("en")}
                      className="rounded-full"
                    >
                      English
                    </Button>
                    <Button
                      variant={validLocale === "fr" ? "default" : "outline"}
                      onClick={() => switchLanguage("fr")}
                      className="rounded-full"
                    >
                      Français
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}
