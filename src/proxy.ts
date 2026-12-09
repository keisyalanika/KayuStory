import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";

export default auth((request) => {
  if (request.auth?.user?.role === "admin") {
    return NextResponse.next();
  }

  const { pathname, search, origin } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid. Silakan masuk kembali." },
      { status: 401 },
    );
  }

  const loginUrl = new URL("/login", origin);
  loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);

  return NextResponse.redirect(loginUrl);
});

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
