// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const proxyUrl = new URL('/api/proxy/auth/login', req.url);

  const res = await fetch(proxyUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  const response = NextResponse.json({ success: true });  
  // ✅ Set cookie
  response.cookies.set('access_token', data.token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',    
    path: '/',
  });

  return response;
}