import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { listAllOrders } from '@/services/orderService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '20')

    const result = await listAllOrders({ page, limit })
    return NextResponse.json(result)
  } catch (err) {
    return handleApiError(err)
  }
}
