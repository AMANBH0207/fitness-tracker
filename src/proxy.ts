import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const AUTH_ROUTES = [
    "/login",
    "/signup",
    "/forgot-password",
];

const PROTECTED_ROUTES = [
    "/",
    "/dashboard",
    "/profile",
    "/workouts",
    "/steps",
    "/water",
    "/weight",
    "/settings",
    "/goals",
    "/analytics",
    "/calories",
    "/coach",
];

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api") ||
        pathname.includes(".")
    ) {
        return NextResponse.next();
    }

    const token = request.cookies.get("token")?.value;

    const isAuthRoute = AUTH_ROUTES.some(route =>
        pathname.startsWith(route)
    );

    const isProtectedRoute = PROTECTED_ROUTES.some(route =>
        route === "/"
            ? pathname === "/"
            : pathname.startsWith(route)
    );

    // Public page
    if (!isAuthRoute && !isProtectedRoute) {
        return NextResponse.next();
    }

    // Not logged in
    if (!token) {
        if (isProtectedRoute) {
            return NextResponse.redirect(
                new URL("/login", request.url)
            );
        }

        return NextResponse.next();
    }

    try {
        await jwtVerify(token, secret);

        // Already logged in
        if (isAuthRoute) {
            return NextResponse.redirect(
                new URL("/dashboard", request.url)
            );
        }

        return NextResponse.next();
    } catch {
        const response = NextResponse.redirect(
            new URL("/login", request.url)
        );

        response.cookies.delete("token");

        return response;
    }
}

export const config = {
    matcher: [
        "/",
        "/dashboard/:path*",
        "/profile/:path*",
        "/workouts/:path*",
        "/steps/:path*",
        "/water/:path*",
        "/weight/:path*",
        "/settings/:path*",
        "/goals/:path*",
        "/analytics/:path*",
        "/calories/:path*",
        "/coach/:path*",
        "/login",
        "/signup",
        "/forgot-password",
    ],
};