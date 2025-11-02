import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body || {};
    if (!email || !password) {
      return new NextResponse('Missing credentials', { status: 400 });
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set('auth', '1', { httpOnly: true, path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 * 7 });
    return res;
  } catch (e) {
    return new NextResponse('Bad Request', { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('auth', '', { httpOnly: true, path: '/', sameSite: 'lax', maxAge: 0 });
  return res;
}
