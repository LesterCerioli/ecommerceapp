import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { listProducts, createProduct } from '@/services/productService'
import { handleApiError } from '@/lib/api-response'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '20')
    const categoryId = searchParams.get('categoryId') ?? undefined
    const search = searchParams.get('search') ?? undefined

    const result = await listProducts({ page, limit, categoryId, search, activeOnly: true })
    return NextResponse.json(result)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function POST(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const body = await request.json()
    const { name, description, price, stock, imageUrl, categoryId } = body

    if (!name || !description || price === undefined || stock === undefined || !categoryId) {
      return NextResponse.json(
        { error: 'Missing required fields: name, description, price, stock, categoryId' },
        { status: 400 },
      )
    }

    const product = await createProduct({ name, description, price, stock, imageUrl, categoryId })
    return NextResponse.json(product, { status: 201 })
  } catch (err) {
    return handleApiError(err)
  }
}
