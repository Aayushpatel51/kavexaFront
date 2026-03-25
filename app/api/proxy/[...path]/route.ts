// nextjs/app/api/proxy/[...path]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.API_URL || 'http://localhost:3001';

async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }  // ← Promise type
) {
  const { path } = await params;  // ← await it
  const nestPath = path.join('/');
  const url = new URL(req.url);
  const nestUrl = `${API_URL}/${nestPath}${url.search}`;

  const cookieStore = await cookies();  // ← also needs await in Next.js 15
  const token = cookieStore.get('access_token')?.value;

  try {
    const res = await fetch(nestUrl, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...(req.method !== 'GET' && { body: req.body }),
      duplex: 'half',
    } as RequestInit);

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    return NextResponse.json(
      { message: 'Proxy error', error: String(err) },
      { status: 502 }
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;