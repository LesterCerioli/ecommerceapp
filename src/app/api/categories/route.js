import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { listCategories, createCategory } from '@/services/categoryService'
import { handleApiError } from '@/lib/api-response'

export async function GET() {
  try {
    const categories = await listCategories()
    return NextResponse.json(categories)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function POST(request) {
  try {
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const body = await request.json()
    const { name, slug } = body

    if (!name) {
      return NextResponse.json({ error: 'Missing required field: name' }, { status: 400 })
    }

    const category = await createCategory({ name, slug })
    return NextResponse.json(category, { status: 201 })
  } catch (err) {
    return handleApiError(err)
  }
}
