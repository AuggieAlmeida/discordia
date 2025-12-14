import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const protectedRoutes = ['/store', '/profile', '/dashboard'];
const adminRoutes = ['/admin'];
const moderatorRoutes = ['/moderator'];
const redirectIfUnauthenticated = '/login';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = protectedRoutes.some((route) =>
    pathname === route || pathname.startsWith(`${route}/`)
  );
  const isAdminRoute = adminRoutes.some((route) =>
    pathname === route || pathname.startsWith(`${route}/`)
  );
  const isModeratorRoute = moderatorRoutes.some((route) =>
    pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!isProtected && !isAdminRoute && !isModeratorRoute) {
    return NextResponse.next();
  }

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    const loginUrl = new URL(redirectIfUnauthenticated, request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based access control
  const userRole = token.role as string;

  if (isAdminRoute && userRole !== 'administrator') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  if (isModeratorRoute && !['administrator', 'moderator'].includes(userRole)) {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/store/:path*', '/profile/:path*', '/dashboard/:path*', '/admin/:path*', '/moderator/:path*']
};


