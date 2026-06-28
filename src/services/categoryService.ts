import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/auth'
import { Category } from '@/types'

interface DbCategory {
  id: string
  name: string
  slug: string
  created_at: Date
  updated_at: Date
}

interface CategoryInput {
  name: string
  slug?: string
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function sanitize(c: DbCategory): Category {
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    createdAt: c.created_at.toISOString(),
    updatedAt: c.updated_at.toISOString(),
  }
}

export async function listCategories(): Promise<Category[]> {
  const rows = await prisma.$queryRaw<DbCategory[]>`
    SELECT * FROM public.categories ORDER BY name ASC
  `
  return rows.map(sanitize)
}

export async function getCategoryById(id: string): Promise<Category> {
  const [row] = await prisma.$queryRaw<DbCategory[]>`
    SELECT * FROM public.categories WHERE id = ${id}
  `
  if (!row) throw new ApiError('Category not found', 404)
  return sanitize(row)
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const slug = input.slug ?? toSlug(input.name)

  const [existing] = await prisma.$queryRaw<DbCategory[]>`
    SELECT id FROM public.categories WHERE name = ${input.name} OR slug = ${slug}
  `
  if (existing) throw new ApiError('Category name or slug already in use', 409)

  const [row] = await prisma.$queryRaw<DbCategory[]>`
    INSERT INTO public.categories (name, slug)
    VALUES (${input.name}, ${slug})
    RETURNING *
  `
  return sanitize(row)
}

export async function updateCategory(id: string, input: Partial<CategoryInput>): Promise<Category> {
  const [exists] = await prisma.$queryRaw<DbCategory[]>`
    SELECT id FROM public.categories WHERE id = ${id}
  `
  if (!exists) throw new ApiError('Category not found', 404)

  const sets: Prisma.Sql[] = []
  if (input.name) sets.push(Prisma.sql`name = ${input.name}`)
  if (input.slug) sets.push(Prisma.sql`slug = ${input.slug}`)
  sets.push(Prisma.sql`updated_at = now()`)

  const [row] = await prisma.$queryRaw<DbCategory[]>`
    UPDATE public.categories SET ${Prisma.join(sets, ', ')} WHERE id = ${id} RETURNING *
  `
  return sanitize(row)
}

export async function deleteCategory(id: string): Promise<void> {
  const [row] = await prisma.$queryRaw<DbCategory[]>`
    SELECT id FROM public.categories WHERE id = ${id}
  `
  if (!row) throw new ApiError('Category not found', 404)

  const [{ count }] = await prisma.$queryRaw<[{ count: bigint }]>`
    SELECT COUNT(*) as count FROM public.products WHERE category_id = ${id}
  `
  if (Number(count) > 0) throw new ApiError('Cannot delete category with associated products', 409)

  await prisma.$executeRaw`DELETE FROM public.categories WHERE id = ${id}`
}
