import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/auth'
import { Cart } from '@/types'

interface DbCart {
  id: string
  user_id: string
  created_at: Date
  updated_at: Date
}

interface DbCartItem {
  id: string
  cart_id: string
  product_id: string
  quantity: number
  created_at: Date
  updated_at: Date
}

interface DbCartItemRow extends DbCartItem {
  p_id: string
  p_name: string
  p_description: string
  p_price: unknown
  p_stock: number
  p_image_url: string | null
  p_category_id: string
  p_active: boolean
  p_created_at: Date
  p_updated_at: Date
}

interface DbProduct {
  id: string
  name: string
  price: unknown
  stock: number
  active: boolean
}

function sanitize(cart: DbCart, items: DbCartItemRow[]): Cart {
  return {
    id: cart.id,
    userId: cart.user_id,
    createdAt: cart.created_at.toISOString(),
    updatedAt: cart.updated_at.toISOString(),
    items: items.map((i) => ({
      id: i.id,
      cartId: i.cart_id,
      productId: i.product_id,
      quantity: i.quantity,
      createdAt: i.created_at.toISOString(),
      updatedAt: i.updated_at.toISOString(),
      product: {
        id: i.p_id,
        name: i.p_name,
        description: i.p_description,
        price: String(i.p_price),
        stock: i.p_stock,
        imageUrl: i.p_image_url,
        categoryId: i.p_category_id,
        active: i.p_active,
        createdAt: i.p_created_at.toISOString(),
        updatedAt: i.p_updated_at.toISOString(),
      },
    })),
  }
}

async function fetchCartWithItems(cartId: string): Promise<DbCartItemRow[]> {
  return prisma.$queryRaw<DbCartItemRow[]>`
    SELECT
      ci.id, ci.cart_id, ci.product_id, ci.quantity, ci.created_at, ci.updated_at,
      p.id as p_id, p.name as p_name, p.description as p_description, p.price as p_price,
      p.stock as p_stock, p.image_url as p_image_url, p.category_id as p_category_id,
      p.active as p_active, p.created_at as p_created_at, p.updated_at as p_updated_at
    FROM public.cart_items ci
    JOIN public.products p ON p.id = ci.product_id
    WHERE ci.cart_id = ${cartId}
    ORDER BY ci.created_at ASC
  `
}

async function findOrCreateCart(userId: string): Promise<DbCart> {
  const [cart] = await prisma.$queryRaw<DbCart[]>`
    SELECT * FROM public.carts WHERE user_id = ${userId}
  `
  if (cart) return cart

  const [created] = await prisma.$queryRaw<DbCart[]>`
    INSERT INTO public.carts (user_id) VALUES (${userId}) RETURNING *
  `
  return created
}

export async function getCart(userId: string): Promise<Cart> {
  const cart = await findOrCreateCart(userId)
  const items = await fetchCartWithItems(cart.id)
  return sanitize(cart, items)
}

export async function addCartItem(userId: string, productId: string, quantity: number): Promise<Cart> {
  const [product] = await prisma.$queryRaw<DbProduct[]>`
    SELECT id, name, price, stock, active FROM public.products WHERE id = ${productId}
  `
  if (!product) throw new ApiError('Product not found', 404)
  if (!product.active) throw new ApiError('Product is no longer available', 410)
  if (product.stock < quantity) throw new ApiError('Insufficient stock', 409)

  const cart = await findOrCreateCart(userId)

  const [existing] = await prisma.$queryRaw<DbCartItem[]>`
    SELECT * FROM public.cart_items WHERE cart_id = ${cart.id} AND product_id = ${productId}
  `

  if (existing) {
    const newQty = existing.quantity + quantity
    if (product.stock < newQty) throw new ApiError('Insufficient stock', 409)

    await prisma.$executeRaw`
      UPDATE public.cart_items SET quantity = ${newQty}, updated_at = now()
      WHERE id = ${existing.id}
    `
  } else {
    await prisma.$executeRaw`
      INSERT INTO public.cart_items (cart_id, product_id, quantity)
      VALUES (${cart.id}, ${productId}, ${quantity})
    `
  }

  const items = await fetchCartWithItems(cart.id)
  return sanitize(cart, items)
}

export async function updateCartItem(userId: string, itemId: string, quantity: number): Promise<Cart> {
  const [item] = await prisma.$queryRaw<(DbCartItem & { cart_user_id: string; product_stock: number })[]>`
    SELECT ci.*, c.user_id as cart_user_id, p.stock as product_stock
    FROM public.cart_items ci
    JOIN public.carts c ON c.id = ci.cart_id
    JOIN public.products p ON p.id = ci.product_id
    WHERE ci.id = ${itemId}
  `

  if (!item || item.cart_user_id !== userId) throw new ApiError('Cart item not found', 404)
  if (item.product_stock < quantity) throw new ApiError('Insufficient stock', 409)

  await prisma.$executeRaw`
    UPDATE public.cart_items SET quantity = ${quantity}, updated_at = now() WHERE id = ${itemId}
  `

  const items = await fetchCartWithItems(item.cart_id)
  const [cart] = await prisma.$queryRaw<DbCart[]>`SELECT * FROM public.carts WHERE id = ${item.cart_id}`
  return sanitize(cart, items)
}

export async function removeCartItem(userId: string, itemId: string): Promise<Cart> {
  const [item] = await prisma.$queryRaw<(DbCartItem & { cart_user_id: string })[]>`
    SELECT ci.*, c.user_id as cart_user_id
    FROM public.cart_items ci
    JOIN public.carts c ON c.id = ci.cart_id
    WHERE ci.id = ${itemId}
  `

  if (!item || item.cart_user_id !== userId) throw new ApiError('Cart item not found', 404)

  await prisma.$executeRaw`DELETE FROM public.cart_items WHERE id = ${itemId}`

  const items = await fetchCartWithItems(item.cart_id)
  const [cart] = await prisma.$queryRaw<DbCart[]>`SELECT * FROM public.carts WHERE id = ${item.cart_id}`
  return sanitize(cart, items)
}
