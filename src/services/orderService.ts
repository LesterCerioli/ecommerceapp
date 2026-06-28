import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { ApiError } from '@/lib/auth'
import { Order, PaginatedResponse, PaginationParams, OrderStatus } from '@/types'

interface DbOrder {
  id: string
  user_id: string
  address_id: string
  status: string
  total: unknown
  created_at: Date
  updated_at: Date
}

interface DbAddress {
  id: string
  user_id: string
  street: string
  number: string
  complement: string | null
  neighborhood: string
  city: string
  state: string
  zip_code: string
  country: string
  created_at: Date
  updated_at: Date
}

interface DbOrderWithAddress extends DbOrder {
  a_user_id: string
  street: string
  number: string
  complement: string | null
  neighborhood: string
  city: string
  state: string
  zip_code: string
  country: string
  a_created_at: Date
  a_updated_at: Date
}

interface DbOrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: unknown
}

interface DbOrderItemWithProduct extends DbOrderItem {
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

interface DbCartItemWithProduct {
  id: string
  cart_id: string
  product_id: string
  quantity: number
  product_price: unknown
  product_stock: number
  product_active: boolean
  product_name: string
}

function sanitizeOrder(o: DbOrderWithAddress, items: DbOrderItemWithProduct[]): Order {
  return {
    id: o.id,
    userId: o.user_id,
    addressId: o.address_id,
    status: o.status as OrderStatus,
    total: String(o.total),
    createdAt: o.created_at.toISOString(),
    updatedAt: o.updated_at.toISOString(),
    address: {
      id: o.address_id,
      userId: o.a_user_id,
      street: o.street,
      number: o.number,
      complement: o.complement,
      neighborhood: o.neighborhood,
      city: o.city,
      state: o.state,
      zipCode: o.zip_code,
      country: o.country,
      createdAt: o.a_created_at.toISOString(),
      updatedAt: o.a_updated_at.toISOString(),
    },
    items: items.map((i) => ({
      id: i.id,
      orderId: i.order_id,
      productId: i.product_id,
      quantity: i.quantity,
      price: String(i.price),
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

async function fetchOrderWithRelations(orderId: string): Promise<DbOrderWithAddress | undefined> {
  const [row] = await prisma.$queryRaw<DbOrderWithAddress[]>`
    SELECT
      o.id, o.user_id, o.address_id, o.status, o.total, o.created_at, o.updated_at,
      a.user_id as a_user_id, a.street, a.number, a.complement, a.neighborhood,
      a.city, a.state, a.zip_code, a.country,
      a.created_at as a_created_at, a.updated_at as a_updated_at
    FROM public.orders o
    JOIN public.addresses a ON a.id = o.address_id
    WHERE o.id = ${orderId}
  `
  return row
}

async function fetchOrderItems(orderId: string): Promise<DbOrderItemWithProduct[]> {
  return prisma.$queryRaw<DbOrderItemWithProduct[]>`
    SELECT
      oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price,
      p.id as p_id, p.name as p_name, p.description as p_description, p.price as p_price,
      p.stock as p_stock, p.image_url as p_image_url, p.category_id as p_category_id,
      p.active as p_active, p.created_at as p_created_at, p.updated_at as p_updated_at
    FROM public.order_items oi
    JOIN public.products p ON p.id = oi.product_id
    WHERE oi.order_id = ${orderId}
  `
}

export async function createOrderFromCart(userId: string, addressId: string): Promise<Order> {
  const [address] = await prisma.$queryRaw<DbAddress[]>`
    SELECT * FROM public.addresses WHERE id = ${addressId}
  `
  if (!address || address.user_id !== userId) throw new ApiError('Address not found', 404)

  const cartItems = await prisma.$queryRaw<DbCartItemWithProduct[]>`
    SELECT
      ci.id, ci.cart_id, ci.product_id, ci.quantity,
      p.price as product_price, p.stock as product_stock,
      p.active as product_active, p.name as product_name
    FROM public.carts c
    JOIN public.cart_items ci ON ci.cart_id = c.id
    JOIN public.products p ON p.id = ci.product_id
    WHERE c.user_id = ${userId}
  `
  if (cartItems.length === 0) throw new ApiError('Cart is empty', 400)

  for (const item of cartItems) {
    if (!item.product_active) {
      throw new ApiError(`Product "${item.product_name}" is no longer available`, 410)
    }
    if (item.product_stock < item.quantity) {
      throw new ApiError(`Insufficient stock for "${item.product_name}"`, 409)
    }
  }

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(String(item.product_price)) * item.quantity,
    0,
  )

  const orderId = await prisma.$transaction(async (tx) => {
    for (const item of cartItems) {
      await tx.$executeRaw`
        UPDATE public.products
        SET stock = stock - ${item.quantity}, updated_at = now()
        WHERE id = ${item.product_id}
      `
    }

    const [order] = await tx.$queryRaw<[{ id: string }]>`
      INSERT INTO public.orders (user_id, address_id, total, status)
      VALUES (${userId}, ${addressId}, ${total}, 'PENDING')
      RETURNING id
    `

    for (const item of cartItems) {
      await tx.$executeRaw`
        INSERT INTO public.order_items (order_id, product_id, quantity, price)
        VALUES (${order.id}, ${item.product_id}, ${item.quantity}, ${item.product_price})
      `
    }

    await tx.$executeRaw`
      DELETE FROM public.cart_items WHERE cart_id = ${cartItems[0].cart_id}
    `

    return order.id
  })

  const orderRow = await fetchOrderWithRelations(orderId)
  const items = await fetchOrderItems(orderId)
  return sanitizeOrder(orderRow!, items)
}

export async function listUserOrders(
  userId: string,
  params: PaginationParams = {},
): Promise<PaginatedResponse<Order>> {
  const { page = 1, limit = 10 } = params
  const offset = (page - 1) * limit

  const [{ count }] = await prisma.$queryRaw<[{ count: bigint }]>`
    SELECT COUNT(*) as count FROM public.orders WHERE user_id = ${userId}
  `
  const total = Number(count)

  const orders = await prisma.$queryRaw<DbOrderWithAddress[]>`
    SELECT
      o.id, o.user_id, o.address_id, o.status, o.total, o.created_at, o.updated_at,
      a.user_id as a_user_id, a.street, a.number, a.complement, a.neighborhood,
      a.city, a.state, a.zip_code, a.country,
      a.created_at as a_created_at, a.updated_at as a_updated_at
    FROM public.orders o
    JOIN public.addresses a ON a.id = o.address_id
    WHERE o.user_id = ${userId}
    ORDER BY o.created_at DESC
    LIMIT ${limit} OFFSET ${offset}
  `

  if (orders.length === 0) {
    return { data: [], total, page, limit, totalPages: Math.ceil(total / limit) }
  }

  const orderIds = orders.map((o) => o.id)
  const allItems = await prisma.$queryRaw<DbOrderItemWithProduct[]>`
    SELECT
      oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price,
      p.id as p_id, p.name as p_name, p.description as p_description, p.price as p_price,
      p.stock as p_stock, p.image_url as p_image_url, p.category_id as p_category_id,
      p.active as p_active, p.created_at as p_created_at, p.updated_at as p_updated_at
    FROM public.order_items oi
    JOIN public.products p ON p.id = oi.product_id
    WHERE oi.order_id IN (${Prisma.join(orderIds)})
  `

  const data = orders.map((o) => sanitizeOrder(o, allItems.filter((i) => i.order_id === o.id)))
  return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
}

export async function getOrderById(orderId: string, userId: string): Promise<Order> {
  const orderRow = await fetchOrderWithRelations(orderId)
  if (!orderRow) throw new ApiError('Order not found', 404)
  if (orderRow.user_id !== userId) throw new ApiError('Order not found', 404)

  const items = await fetchOrderItems(orderId)
  return sanitizeOrder(orderRow, items)
}

export async function cancelOrder(orderId: string, userId: string): Promise<Order> {
  const [order] = await prisma.$queryRaw<DbOrder[]>`
    SELECT * FROM public.orders WHERE id = ${orderId}
  `
  if (!order) throw new ApiError('Order not found', 404)
  if (order.user_id !== userId) throw new ApiError('Order not found', 404)

  const cancellable: OrderStatus[] = ['PENDING', 'CONFIRMED']
  if (!cancellable.includes(order.status as OrderStatus)) {
    throw new ApiError(`Order cannot be cancelled in status "${order.status}"`, 409)
  }

  await prisma.$transaction(async (tx) => {
    const items = await tx.$queryRaw<DbOrderItem[]>`
      SELECT * FROM public.order_items WHERE order_id = ${orderId}
    `
    for (const item of items) {
      await tx.$executeRaw`
        UPDATE public.products
        SET stock = stock + ${item.quantity}, updated_at = now()
        WHERE id = ${item.product_id}
      `
    }

    await tx.$executeRaw`
      UPDATE public.orders SET status = 'CANCELLED', updated_at = now() WHERE id = ${orderId}
    `
  })

  const orderRow = await fetchOrderWithRelations(orderId)
  const items = await fetchOrderItems(orderId)
  return sanitizeOrder(orderRow!, items)
}

export async function listAllOrders(params: PaginationParams = {}): Promise<PaginatedResponse<Order>> {
  const { page = 1, limit = 20 } = params
  const offset = (page - 1) * limit

  const [{ count }] = await prisma.$queryRaw<[{ count: bigint }]>`
    SELECT COUNT(*) as count FROM public.orders
  `
  const total = Number(count)

  const orders = await prisma.$queryRaw<DbOrderWithAddress[]>`
    SELECT
      o.id, o.user_id, o.address_id, o.status, o.total, o.created_at, o.updated_at,
      a.user_id as a_user_id, a.street, a.number, a.complement, a.neighborhood,
      a.city, a.state, a.zip_code, a.country,
      a.created_at as a_created_at, a.updated_at as a_updated_at
    FROM public.orders o
    JOIN public.addresses a ON a.id = o.address_id
    ORDER BY o.created_at DESC
    LIMIT ${limit} OFFSET ${offset}
  `

  if (orders.length === 0) {
    return { data: [], total, page, limit, totalPages: Math.ceil(total / limit) }
  }

  const orderIds = orders.map((o) => o.id)
  const allItems = await prisma.$queryRaw<DbOrderItemWithProduct[]>`
    SELECT
      oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price,
      p.id as p_id, p.name as p_name, p.description as p_description, p.price as p_price,
      p.stock as p_stock, p.image_url as p_image_url, p.category_id as p_category_id,
      p.active as p_active, p.created_at as p_created_at, p.updated_at as p_updated_at
    FROM public.order_items oi
    JOIN public.products p ON p.id = oi.product_id
    WHERE oi.order_id IN (${Prisma.join(orderIds)})
  `

  const data = orders.map((o) => sanitizeOrder(o, allItems.filter((i) => i.order_id === o.id)))
  return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
  const [exists] = await prisma.$queryRaw<[{ id: string }]>`
    SELECT id FROM public.orders WHERE id = ${orderId}
  `
  if (!exists) throw new ApiError('Order not found', 404)

  await prisma.$executeRaw`
    UPDATE public.orders SET status = ${status}, updated_at = now() WHERE id = ${orderId}
  `

  const orderRow = await fetchOrderWithRelations(orderId)
  const items = await fetchOrderItems(orderId)
  return sanitizeOrder(orderRow!, items)
}
