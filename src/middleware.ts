import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, isValidAdminSession } from '@/lib/adminSession';

export function middleware(request: NextRequest) {
  const session = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (isValidAdminSession(session)) return NextResponse.next();

  const loginUrl = new URL('/admin', request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/admin/dashboard/:path*'],
};
