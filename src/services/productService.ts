import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/auth'
import { Product, PaginatedResponse, PaginationParams } from '@/types'

interface DbProductRow {
  id: string
  name: string
  description: string
  price: unknown
  stock: number
  image_url: string | null
  category_id: string
  active: boolean
  created_at: Date
  updated_at: Date
  c_id: string
  c_name: string
  c_slug: string
  c_created_at: Date
  c_updated_at: Date
}

interface ProductInput {
  name: string
  description: string
  price: number
  stock: number
  imageUrl?: string
  categoryId: string
}

interface ProductFilters extends PaginationParams {
  categoryId?: string
  search?: string
  activeOnly?: boolean
}

function sanitize(p: DbProductRow): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: String(p.price),
    stock: p.stock,
    imageUrl: p.image_url,
    categoryId: p.category_id,
    active: p.active,
    createdAt: p.created_at.toISOString(),
    updatedAt: p.updated_at.toISOString(),
    category: {
      id: p.c_id,
      name: p.c_name,
      slug: p.c_slug,
      createdAt: p.c_created_at.toISOString(),
      updatedAt: p.c_updated_at.toISOString(),
    },
  }
}

export async function listProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
  const { page = 1, limit = 20, categoryId, search, activeOnly = true } = filters
  const offset = (page - 1) * limit

  const activeFilter = activeOnly ? Prisma.sql`p.active = TRUE` : Prisma.sql`TRUE`
  const categoryFilter = categoryId ? Prisma.sql`p.category_id = ${categoryId}` : Prisma.sql`TRUE`
  const searchFilter = search
    ? Prisma.sql`(p.name ILIKE ${'%' + search + '%'} OR p.description ILIKE ${'%' + search + '%'})`
    : Prisma.sql`TRUE`

  const [{ count }] = await prisma.$queryRaw<[{ count: bigint }]>`
    SELECT COUNT(*) as count FROM public.products p
    WHERE ${activeFilter} AND ${categoryFilter} AND ${searchFilter}
  `

  const rows = await prisma.$queryRaw<DbProductRow[]>`
    SELECT
      p.id, p.name, p.description, p.price, p.stock, p.image_url, p.category_id, p.active,
      p.created_at, p.updated_at,
      c.id as c_id, c.name as c_name, c.slug as c_slug,
      c.created_at as c_created_at, c.updated_at as c_updated_at
    FROM public.products p
    JOIN public.categories c ON c.id = p.category_id
    WHERE ${activeFilter} AND ${categoryFilter} AND ${searchFilter}
    ORDER BY p.created_at DESC
    LIMIT ${limit} OFFSET ${offset}
  `

  const total = Number(count)
  return { data: rows.map(sanitize), total, page, limit, totalPages: Math.ceil(total / limit) }
}

export async function getProductById(id: string): Promise<Product> {
  const [row] = await prisma.$queryRaw<DbProductRow[]>`
    SELECT
      p.id, p.name, p.description, p.price, p.stock, p.image_url, p.category_id, p.active,
      p.created_at, p.updated_at,
      c.id as c_id, c.name as c_name, c.slug as c_slug,
      c.created_at as c_created_at, c.updated_at as c_updated_at
    FROM public.products p
    JOIN public.categories c ON c.id = p.category_id
    WHERE p.id = ${id}
  `
  if (!row) throw new ApiError('Product not found', 404)
  return sanitize(row)
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const [category] = await prisma.$queryRaw<[{ id: string }]>`
    SELECT id FROM public.categories WHERE id = ${input.categoryId}
  `
  if (!category) throw new ApiError('Category not found', 404)

  const [created] = await prisma.$queryRaw<[{ id: string }]>`
    INSERT INTO public.products (name, description, price, stock, image_url, category_id)
    VALUES (${input.name}, ${input.description}, ${input.price}, ${input.stock},
            ${input.imageUrl ?? null}, ${input.categoryId})
    RETURNING id
  `
  return getProductById(created.id)
}

export async function updateProduct(id: string, input: Partial<ProductInput>): Promise<Product> {
  const [exists] = await prisma.$queryRaw<[{ id: string }]>`
    SELECT id FROM public.products WHERE id = ${id}
  `
  if (!exists) throw new ApiError('Product not found', 404)

  if (input.categoryId) {
    const [cat] = await prisma.$queryRaw<[{ id: string }]>`
      SELECT id FROM public.categories WHERE id = ${input.categoryId}
    `
    if (!cat) throw new ApiError('Category not found', 404)
  }

  const sets: Prisma.Sql[] = []
  if (input.name !== undefined) sets.push(Prisma.sql`name = ${input.name}`)
  if (input.description !== undefined) sets.push(Prisma.sql`description = ${input.description}`)
  if (input.price !== undefined) sets.push(Prisma.sql`price = ${input.price}`)
  if (input.stock !== undefined) sets.push(Prisma.sql`stock = ${input.stock}`)
  if (input.imageUrl !== undefined) sets.push(Prisma.sql`image_url = ${input.imageUrl}`)
  if (input.categoryId !== undefined) sets.push(Prisma.sql`category_id = ${input.categoryId}`)
  sets.push(Prisma.sql`updated_at = now()`)

  await prisma.$executeRaw`
    UPDATE public.products SET ${Prisma.join(sets, ', ')} WHERE id = ${id}
  `
  return getProductById(id)
}

export async function deactivateProduct(id: string): Promise<Product> {
  const [exists] = await prisma.$queryRaw<[{ id: string }]>`
    SELECT id FROM public.products WHERE id = ${id}
  `
  if (!exists) throw new ApiError('Product not found', 404)

  await prisma.$executeRaw`
    UPDATE public.products SET active = FALSE, updated_at = now() WHERE id = ${id}
  `
  return getProductById(id)
}
