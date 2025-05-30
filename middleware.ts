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

  return NextResponse.next()
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next).*)",
    // Match reset password paths specifically
    "/reset-password/:path*",
    "/:locale/reset-password/:path*",
  ],
}
