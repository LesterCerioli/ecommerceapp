import { NextResponse } from 'next/server'
import { getAuthPayload } from '@/lib/auth'
import { getOrderById } from '@/services/orderService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))

    const order = await getOrderById(id, payload.userId)
    return NextResponse.json(order)
  } catch (err) {
    return handleApiError(err)
  }
}
