import { NextResponse } from 'next/server'
import { getAuthPayload, requireRole } from '@/lib/auth'
import { getProductById, updateProduct, deactivateProduct } from '@/services/productService'
import { handleApiError } from '@/lib/api-response'

export async function GET(_request, { params }) {
  try {
    const { id } = await params
    const product = await getProductById(id)
    return NextResponse.json(product)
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
    const product = await updateProduct(id, body)
    return NextResponse.json(product)
  } catch (err) {
    return handleApiError(err)
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params
    const payload = getAuthPayload(request.headers.get('Authorization'))
    requireRole(payload, 'ADMIN')

    const product = await deactivateProduct(id)
    return NextResponse.json(product)
  } catch (err) {
    return handleApiError(err)
  }
}
