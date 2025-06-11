import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check for duplicate reset-password paths that might cause redirect loops
  if (pathname.includes("/reset-password/reset-password")) {
    const token = request.nextUrl.searchParams.get("token")
    // Fix the path by removing the duplicate segment
    return NextResponse.redirect(new URL(`/en/reset-password?token=${token}`, request.url))
  }

  // Handle direct reset-password links (without locale)
  if (pathname === "/reset-password" && request.nextUrl.searchParams.has("token")) {
    const token = request.nextUrl.searchParams.get("token")
    // Redirect to the proper localized reset password page
    return NextResponse.redirect(new URL(`/en/reset-password?token=${token}`, request.url))
  }

  // Protected routes that require authentication
  const protectedRoutes = ["/profile", "/profile/webinars", "/dashboard", "/admin"]

  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some((route) => {
    // Check for both localized and non-localized paths
    return pathname === route || pathname.startsWith(`/en${route}`) || pathname.startsWith(`/fr${route}`)
  })

  if (isProtectedRoute) {
    // Check for authentication token in cookies
    const token = request.cookies.get("token")?.value || request.cookies.get("accessToken")?.value

    if (!token) {
      // Extract locale from pathname
      const locale = pathname.startsWith("/fr") ? "fr" : "en"

      // Redirect to sign-in page with return URL
      const signInUrl = new URL(`/${locale}/sign-in`, request.url)
      signInUrl.searchParams.set("returnUrl", pathname)

      return NextResponse.redirect(signInUrl)
    }

    // TODO: Add token validation here if needed
    // For now, we'll rely on client-side validation
  }

  // Redirect authenticated users away from auth pages
  const authRoutes = ["/sign-in", "/sign-up", "/forgot-password"]
  const isAuthRoute = authRoutes.some((route) => {
    return pathname === route || pathname.startsWith(`/en${route}`) || pathname.startsWith(`/fr${route}`)
  })

  if (isAuthRoute) {
    const token = request.cookies.get("token")?.value || request.cookies.get("accessToken")?.value

    if (token) {
      // Extract locale from pathname
      const locale = pathname.startsWith("/fr") ? "fr" : "en"

      // Check for return URL in query params
      const returnUrl = request.nextUrl.searchParams.get("returnUrl")
      if (returnUrl) {
        return NextResponse.redirect(new URL(returnUrl, request.url))
      }

      // Default redirect to home page
      return NextResponse.redirect(new URL(`/${locale}`, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next|api|favicon.ico|.*\\..*|_vercel).*)",
    // Match all paths including auth and protected routes
    "/(en|fr)?/(.*)",
  ],
}
