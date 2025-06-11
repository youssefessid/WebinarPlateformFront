"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
  allowedRoles?: string[]
  fallback?: React.ReactNode
}

export function ProtectedRoute({
  children,
  requireAuth = true,
  redirectTo,
  allowedRoles,
  fallback,
}: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      setIsChecking(false)

      if (requireAuth && !user) {
        const locale = pathname?.split("/")[1] || "en"
        const validLocale = locale === "fr" ? "fr" : "en"

        const signInPath = `/${validLocale}/sign-in`
        const returnUrl = encodeURIComponent(pathname || `/${validLocale}`)
        router.push(`${signInPath}?returnUrl=${returnUrl}`)
        return
      }

      if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        const locale = pathname?.split("/")[1] || "en"
        const validLocale = locale === "fr" ? "fr" : "en"
        router.push(`/${validLocale}`)
        return
      }

      if (redirectTo && user) {
        router.push(redirectTo)
        return
      }
    }
  }, [user, isLoading, requireAuth, allowedRoles, redirectTo, router, pathname])

  if (isLoading || isChecking) {
    if (fallback) {
      return <>{fallback}</>
    }

    return (
      <div className="container py-10">
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (requireAuth && !user) {
    return null
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
