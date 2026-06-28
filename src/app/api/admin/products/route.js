import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { listProducts } from '@/services/productService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '20')
    const categoryId = searchParams.get('categoryId') ?? undefined
    const search = searchParams.get('search') ?? undefined

    const result = await listProducts({ page, limit, categoryId, search, activeOnly: false })
    return NextResponse.json(result)
  } catch (err) {
    return handleApiError(err)
  }
}
