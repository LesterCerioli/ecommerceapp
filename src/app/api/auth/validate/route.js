import { NextResponse } from 'next/server'
import AuthTokenService from '@/services/auth_service'

export async function POST(request) {
  try {
    const body = await request.json()
    const { token } = body

    if (!token) {
      return NextResponse.json({ error: 'Missing required field: token' }, { status: 400 })
    }

    const svc = AuthTokenService.create()
    await svc.validateToken(token)

    return NextResponse.json({ message: 'Token is valid', status: 'valid' }, { status: 200 })
  } catch (err) {
    const message = err.message || 'Unknown error'

    if (message.includes('invalid token or expired')) {
      return NextResponse.json({ error: 'Invalid token', details: message }, { status: 401 })
    }

    return NextResponse.json({ error: 'Internal Server Error', details: message }, { status: 500 })
  }
}
