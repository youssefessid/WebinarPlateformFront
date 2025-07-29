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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { UserAvatar } from "@/components/ui/user-avatar"
import { Logo } from "@/components/ui/logo"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useAuth } from "@/components/providers/auth-provider"
import { Menu, Globe, ChevronRight, Presentation } from "lucide-react"
import { motion } from "framer-motion"
import { CategoriesDropdown } from "@/components/layout/categories-dropdown"
import type { Category } from "@/types/category"
import { fetchCategoriesForHeader } from "@/services/category-service"
import { checkSpeakerRole } from "@/services/speaker-service"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Header({ locale }: { locale: Locale | undefined }) {
  const validLocale: Locale = locale || "en"
  const t = getTranslations(validLocale)
  const pathname = usePathname()
  const router = useRouter()
  const { user, signOut } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [isSpeaker, setIsSpeaker] = useState(false)
  const [speakerCheckLoading, setSpeakerCheckLoading] = useState(true)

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

  // Check if user has speaker role
  useEffect(() => {
    const checkSpeaker = async () => {
      if (!user) {
        setIsSpeaker(false)
        setSpeakerCheckLoading(false)
        return
      }

      try {
        setSpeakerCheckLoading(true)
        const hasSpeakerRole = await checkSpeakerRole()
        setIsSpeaker(hasSpeakerRole)
      } catch (error) {
        console.error("Error checking speaker role:", error)
        setIsSpeaker(false)
      } finally {
        setSpeakerCheckLoading(false)
      }
    }

    checkSpeaker()
  }, [user])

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
                    {t.navigation.home}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href={`/${validLocale}/webinars`} legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    {t.navigation.webinars}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Speaker Dashboard Link - Only show if user is a speaker */}
              {isSpeaker && !speakerCheckLoading && (
                <NavigationMenuItem>
                  <Link href={`/${validLocale}/speaker/dashboard`} legacyBehavior passHref>
                    <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                      <Presentation className="mr-2 h-4 w-4" />
                      {t.speaker?.dashboard?.title || "Speaker Dashboard"}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              )}

              <NavigationMenuItem>
                <CategoriesDropdown locale={validLocale} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Globe className="h-5 w-5" />
                <span className="sr-only">{t.common.language}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => switchLanguage("en")}>{t.language.eng}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchLanguage("fr")}>{t.language.franc}</DropdownMenuItem>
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
                  <Link href={`/${validLocale}/profile`}>{t.navigation.profile}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/${validLocale}/profile/webinars`}>{t.navigation.myWebinars}</Link>
                </DropdownMenuItem>
                
                {/* Speaker Dashboard in dropdown - Only show if user is a speaker */}
                {isSpeaker && !speakerCheckLoading && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href={`/${validLocale}/speaker/dashboard`} className="flex items-center">
                        <Presentation className="mr-2 h-4 w-4" />
                        {t.speaker?.dashboard?.title || "Speaker Dashboard"}
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>{t.auth.signOut}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button variant="ghost" asChild className="rounded-full">
                <Link href={`/${validLocale}/sign-in`}>{t.navigation.signIn}</Link>
              </Button>
              <Button asChild className="rounded-full">
                <Link href={`/${validLocale}/sign-up`}>{t.navigation.signUp}</Link>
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
                    {t.navigation.home}
                  </Link>
                  <Link
                    href={`/${validLocale}/webinars`}
                    className="block text-base font-medium transition-colors hover:text-primary"
                  >
                    {t.navigation.webinars}
                  </Link>
                  
                  {/* Speaker Dashboard in mobile menu */}
                  {isSpeaker && !speakerCheckLoading && (
                    <Link
                      href={`/${validLocale}/speaker/dashboard`}
                      className="flex items-center gap-2 text-base font-medium transition-colors hover:text-primary"
                    >
                      <Presentation className="h-4 w-4" />
                      {t.speaker?.dashboard?.title || "Speaker Dashboard"}
                    </Link>
                  )}
                  
                  <div className="pt-3 border-t">
                    <p className="font-medium mb-2">{t.categories.title}</p>
                    <Accordion type="single" collapsible className="w-full">
                      {loading ? (
                        <p className="text-sm text-muted-foreground py-2">{t.common.loading}</p>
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
                                  <p className="text-sm text-muted-foreground">{t.categories.noCategories}</p>
                                )}
                                <Link
                                  href={`/${validLocale}/webinars?category=${category.id}`}
                                  className="flex items-center gap-1 text-sm font-medium text-primary hover:underline pt-2"
                                >
                                  {t.categories.explore} <ChevronRight className="h-4 w-4" />
                                </Link>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground py-2">{t.categories.noCategories}</p>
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
                        {t.navigation.profile}
                      </Link>
                      <Link
                        href={`/${validLocale}/profile/webinars`}
                        className="block text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.navigation.myWebinars}
                      </Link>
                      <button
                        onClick={signOut}
                        className="block w-full text-left text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.auth.signOut}
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href={`/${validLocale}/sign-in`}
                        className="block text-base font-medium transition-colors hover:text-primary"
                      >
                        {t.navigation.signIn}
                      </Link>
                      <Link href={`/${validLocale}/sign-up`} className="w-full">
                        <Button className="w-full rounded-full">{t.navigation.signUp}</Button>
                      </Link>
                    </>
                  )}
                </div>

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