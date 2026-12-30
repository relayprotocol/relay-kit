import { timingSafeEqual } from 'crypto'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Puts the whole demo behind HTTP Basic auth, so the server-side keys its API
 * routes inject are only usable by people with the demo credentials.
 * `DEMO_BASIC_AUTH` holds `username:password`. Production builds refuse to
 * serve without it; `next dev` runs open when it is unset.
 */
export function proxy(request: NextRequest) {
  const credentials = process.env.DEMO_BASIC_AUTH
  if (!credentials) {
    if (process.env.NODE_ENV === 'development') return NextResponse.next()
    return new NextResponse('Demo authentication is not configured', {
      status: 503
    })
  }

  const expected = Buffer.from(
    `Basic ${Buffer.from(credentials).toString('base64')}`
  )
  const received = Buffer.from(request.headers.get('authorization') ?? '')
  if (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  ) {
    return NextResponse.next()
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Relay SDK demo"' }
  })
}

// Wallets fetch the TonConnect manifest cross-origin without credentials.
export const config = {
  matcher: '/((?!tonconnect-manifest\\.json$).*)'
}
