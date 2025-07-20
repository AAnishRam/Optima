import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  // Only apply middleware to API routes that need authentication
  if (request.nextUrl.pathname.startsWith("/api/chat")) {
    const authHeader = request.headers.get("authorization");
    const userEmail = request.headers.get("x-user-email");

    if (!authHeader || !userEmail) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Pass the user email through to the API route
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-email", userEmail);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
