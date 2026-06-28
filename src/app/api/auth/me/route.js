import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { getUserById } from '@/services/userService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    const user = await getUserById(payload.userId)
    return NextResponse.json(user)
  } catch (err) {
    return handleApiError(err)
  }
}
