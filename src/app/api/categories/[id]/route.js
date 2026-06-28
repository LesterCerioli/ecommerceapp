import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { getCategoryById, updateCategory, deleteCategory } from '@/services/categoryService'
import { handleApiError } from '@/lib/api-response'

export async function GET(_request, { params }) {
  try {
    const { id } = await params
    const category = await getCategoryById(id)
    return NextResponse.json(category)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const body = await request.json()
    const category = await updateCategory(id, body)
    return NextResponse.json(category)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    await deleteCategory(id)
    return new NextResponse(null, { status: 204 })
  } catch (err) {
    return handleApiError(err)
  }
}
