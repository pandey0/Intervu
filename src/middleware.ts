import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const path = req.nextUrl.pathname;
  
  console.log(`[MIDDLEWARE] Path: ${path} | LoggedIn: ${isLoggedIn}`);

  // 1. GUEST USERS
  if (!isLoggedIn) {
    if (path.startsWith("/dashboard") || path.startsWith("/onboard")) {
      console.log("[MIDDLEWARE] Guest accessing protected route -> Redirecting to Signin");
      return NextResponse.redirect(new URL("/auth/signin", req.nextUrl));
    }
  }

  // 2. LOGGED IN USERS
  if (isLoggedIn) {
    if (path.startsWith("/auth")) {
      console.log("[MIDDLEWARE] User on Auth page -> Redirecting to Dashboard");
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
    }
  }
  
  console.log("[MIDDLEWARE] Allowing request...");
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}