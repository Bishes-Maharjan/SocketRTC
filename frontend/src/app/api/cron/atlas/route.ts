import { NextResponse } from 'next/server';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, '');

  if (!apiUrl) {
    return NextResponse.json(
      { ok: false, error: 'NEXT_PUBLIC_API_URL is not configured' },
      { status: 500 },
    );
  }

  try {
    const res = await fetch(`${apiUrl}/atlas`, {
      method: 'GET',
      cache: 'no-store',
    });
    const data = await res.json().catch(() => null);

    return NextResponse.json(
      { ok: res.ok, status: res.status, backend: data },
      { status: res.ok ? 200 : res.status },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { ok: false, error: message },
      { status: 502 },
    );
  }
}
