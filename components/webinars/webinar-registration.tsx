"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useLocale } from "next-intl"

const WebinarRegistration = () => {
  const { user } = useAuth()
  const router = useRouter()
  const locale = useLocale()

  useEffect(() => {
    if (!user) {
      router.push(`/${locale}/sign-in`)
    }
  }, [user, router, locale])

  return (
    <div>
      <h1>Webinar Registration</h1>
      {user ? <p>Welcome, {user?.email}! You are authenticated.</p> : <p>Redirecting to sign-in...</p>}
    </div>
  )
}

export default WebinarRegistration
