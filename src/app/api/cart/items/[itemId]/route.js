import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { updateCartItem, removeCartItem } from '@/services/cartService'
import { handleApiError } from '@/lib/api-response'

export async function PUT(request, { params }) {
  try {
    const { itemId } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const body = await request.json()
    const { quantity } = body

    if (!quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Missing or invalid field: quantity (min: 1)' },
        { status: 400 },
      )
    }

    const cart = await updateCartItem(payload.userId, itemId, quantity)
    return NextResponse.json(cart)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function DELETE(request, { params }) {
  try {
    const { itemId } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const cart = await removeCartItem(payload.userId, itemId)
    return NextResponse.json(cart)
  } catch (err) {
    return handleApiError(err)
  }
}
