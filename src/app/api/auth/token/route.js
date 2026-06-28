import { NextResponse } from 'next/server'
import AuthTokenService from '@/services/auth_service'

export async function POST(request) {
  try {
    const body = await request.json()
    const { client_id, secret } = body

    if (!client_id || !secret) {
      return NextResponse.json(
        { error: 'Missing required fields: client_id, secret' },
        { status: 400 },
      )
    }

    const svc = AuthTokenService.create()
    const result = await svc.generateToken(client_id, secret)

    return NextResponse.json(
      { token: result.token, client_id: result.clientId, expires_at: result.expiresAt },
      { status: 201 },
    )
  } catch (err) {
    const message = err.message || 'Unknown error'

    if (message.includes('invalid client_id or secret')) {
      return NextResponse.json({ error: 'Invalid credentials', details: message }, { status: 401 })
    }

    return NextResponse.json({ error: 'Internal Server Error', details: message }, { status: 500 })
  }
}
