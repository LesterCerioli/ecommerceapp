import { NextResponse } from 'next/server'
import AuthTokenService from '@/services/auth_service'

export const runtime = 'nodejs'

const PUBLIC_PATHS = ['/api/auth/token', '/api/auth/validate']

export async function middleware(request) {
  const { pathname } = request.nextUrl

  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next()
  }

  const authHeader = request.headers.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { error: 'Unauthorized', details: 'Missing Bearer token' },
      { status: 401 },
    )
  }

  const token = authHeader.replace('Bearer ', '')

  try {
    const svc = AuthTokenService.create()
    await svc.validateToken(token)
    return NextResponse.next()
  } catch {
    return NextResponse.json(
      { error: 'Unauthorized', details: 'Invalid or expired token' },
      { status: 401 },
    )
  }
}

export const config = {
  matcher: '/api/:path*',
}
