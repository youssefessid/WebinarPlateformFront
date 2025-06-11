"use client"

import type React from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useEffect } from "react"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectIfAuthenticated?: boolean
  allowedRoles?: string[]
}

export function AuthGuard({
  children,
  requireAuth = false,
  redirectIfAuthenticated = false,
  allowedRoles,
}: AuthGuardProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (isLoading) return

    const locale = pathname?.split("/")[1] || "en"
    const validLocale = locale === "fr" ? "fr" : "en"

    if (redirectIfAuthenticated && user) {
      const returnUrl = searchParams?.get("returnUrl")
      if (returnUrl) {
        router.push(decodeURIComponent(returnUrl))
      } else {
        router.push(`/${validLocale}`)
      }
      return
    }

    if (requireAuth && !user) {
      const returnUrl = encodeURIComponent(pathname || `/${validLocale}`)
      router.push(`/${validLocale}/sign-in?returnUrl=${returnUrl}`)
      return
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      router.push(`/${validLocale}`)
      return
    }
  }, [user, isLoading, requireAuth, redirectIfAuthenticated, allowedRoles, router, pathname, searchParams])

  if (isLoading) {
    return null
  }

  if (redirectIfAuthenticated && user) {
    return null
  }

  if (requireAuth && !user) {
    return null
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
