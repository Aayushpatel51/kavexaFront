// nextjs/app/api/proxy/[...path]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.API_URL;

function isHopByHopHeader(name: string) {
  // https://www.rfc-editor.org/rfc/rfc9110.html#name-hop-by-hop-headers
  return [
    'connection',
    'keep-alive',
    'proxy-authenticate',
    'proxy-authorization',
    'te',
    'trailer',
    'transfer-encoding',
    'upgrade',
  ].includes(name.toLowerCase());
}

async function toUpstreamBody(req: NextRequest) {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined;
  return req.body ?? undefined;
}

async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> } 
) {
  if (!API_URL) {
    return NextResponse.json(
      { message: 'Proxy misconfigured: missing API_URL env var' },
      { status: 500 }
    );
  }

  const { path } = await params;  // ← await it
  const nestPath = path.join('/');
  const url = new URL(req.url);
  const apiOrigin = new URL(API_URL).origin;
  if (apiOrigin === url.origin) {
    return NextResponse.json(
      {
        message:
          'Proxy misconfigured: API_URL points to this Next.js app (would loop). Set API_URL to your upstream backend base URL.',
        apiOrigin,
        appOrigin: url.origin,
      },
      { status: 500 }
    );
  }
  const nestUrl = `${API_URL}/${nestPath}${url.search}`;

  const cookieStore = await cookies(); 
  const token = cookieStore.get('access_token')?.value;

  try {
    const upstreamHeaders = new Headers(req.headers);
    upstreamHeaders.delete('host');
    upstreamHeaders.delete('content-length');

    if (token) {
      upstreamHeaders.set('authorization', `Bearer ${token}`);
    } else {
      upstreamHeaders.delete('authorization');
    }

    const res = await fetch(nestUrl, {
      method: req.method,
      headers: upstreamHeaders,
      body: await toUpstreamBody(req),
      duplex: 'half',
    } as RequestInit);

    const responseHeaders = new Headers();
    res.headers.forEach((value, key) => {
      if (isHopByHopHeader(key)) return;
      // We deliberately avoid forwarding Set-Cookie from upstream here.
      // Auth cookies should be set by our own routes for consistent domain/samesite policy.
      if (key.toLowerCase() === 'set-cookie') return;
      responseHeaders.set(key, value);
    });

    const contentType = res.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      return NextResponse.json(data, { status: res.status, headers: responseHeaders });
    }

    if (
      contentType.includes('application/zip') ||
      contentType.includes('application/octet-stream') ||
      contentType.includes('application/pdf') ||
      contentType.includes('application/vnd')
    ) {
      return new NextResponse(res.body, { status: res.status, headers: responseHeaders });
    }

    const text = await res.text();
    if (!responseHeaders.has('content-type')) {
      responseHeaders.set('content-type', contentType || 'text/plain; charset=utf-8');
    }
    return new NextResponse(text, { status: res.status, headers: responseHeaders });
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