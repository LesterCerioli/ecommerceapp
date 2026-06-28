import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { addCartItem } from '@/services/cartService'
import { handleApiError } from '@/lib/api-response'

export async function POST(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const body = await request.json()
    const { productId, quantity } = body

    if (!productId || !quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Missing or invalid fields: productId, quantity (min: 1)' },
        { status: 400 },
      )
    }

    const cart = await addCartItem(payload.userId, productId, quantity)
    return NextResponse.json(cart, { status: 201 })
  } catch (err) {
    return handleApiError(err)
  }
}
