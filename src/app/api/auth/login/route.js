import { NextResponse } from 'next/server'
import { loginUser } from '@/services/userService'
import { handleApiError } from '@/lib/api-response'

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields: email, password' },
        { status: 400 },
      )
    }

    const result = await loginUser({ email, password })

    return NextResponse.json(result)
  } catch (err) {
    return handleApiError(err)
  }
}
