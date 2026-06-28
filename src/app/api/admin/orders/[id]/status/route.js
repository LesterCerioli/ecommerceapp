import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { updateOrderStatus } from '@/services/orderService'
import { handleApiError } from '@/lib/api-response'

const VALID_STATUSES = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']

export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const body = await request.json()
    const { status } = body

    if (!status || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}` },
        { status: 400 },
      )
    }

    const order = await updateOrderStatus(id, status)
    return NextResponse.json(order)
  } catch (err) {
    return handleApiError(err)
  }
}
