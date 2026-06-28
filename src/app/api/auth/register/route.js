import { NextResponse } from 'next/server'
import { registerUser } from '@/services/userService'
import { handleApiError } from '@/lib/api-response'

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, password, name } = body

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Missing required fields: email, password, name' },
        { status: 400 },
      )
    }

    const result = await registerUser({ email, password, name })

    return NextResponse.json(result, { status: 201 })
  } catch (err) {
    return handleApiError(err)
  }
}
