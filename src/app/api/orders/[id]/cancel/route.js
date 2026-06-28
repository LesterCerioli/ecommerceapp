import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { cancelOrder } from '@/services/orderService'
import { handleApiError } from '@/lib/api-response'

export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const order = await cancelOrder(id, payload.userId)
    return NextResponse.json(order)
  } catch (err) {
    return handleApiError(err)
  }
}
