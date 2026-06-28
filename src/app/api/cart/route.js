import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { getCart } from '@/services/cartService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    const cart = await getCart(payload.userId)
    return NextResponse.json(cart)
  } catch (err) {
    return handleApiError(err)
  }
}
