import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { createOrderFromCart, listUserOrders } from '@/services/orderService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '10')

    const result = await listUserOrders(payload.userId, { page, limit })
    return NextResponse.json(result)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function POST(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const body = await request.json()
    const { addressId } = body

    if (!addressId) {
      return NextResponse.json({ error: 'Missing required field: addressId' }, { status: 400 })
    }

    const order = await createOrderFromCart(payload.userId, addressId)
    return NextResponse.json(order, { status: 201 })
  } catch (err) {
    return handleApiError(err)
  }
}
