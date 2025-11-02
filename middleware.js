import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const auth = request.cookies.get('auth');
  if (!auth) {
    const url = new URL('/', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/accounts/:path*',
    '/transfers/:path*',
    '/payments/:path*',
    '/cards/:path*',
    '/budget/:path*',
    '/support/:path*',
    '/settings/:path*',
  ],
};
