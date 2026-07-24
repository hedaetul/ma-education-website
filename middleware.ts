import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Set to false when maintenance is complete
const MAINTENANCE_MODE = false

// Paths that should still be accessible during maintenance
const BYPASS_PATHS = [
  "/maintenance", // The maintenance page itself
  "/api/health", // Health check endpoint if you have one
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if maintenance mode is enabled
  if (MAINTENANCE_MODE) {
    // Allow bypass paths
    if (BYPASS_PATHS.some(path => pathname.startsWith(path))) {
      return NextResponse.next()
    }

    // Redirect all other paths to maintenance page
    const url = request.nextUrl.clone()
    url.pathname = "/maintenance"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
