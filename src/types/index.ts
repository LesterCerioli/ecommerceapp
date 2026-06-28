export type UserRole = 'CUSTOMER' | 'ADMIN'

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'

export interface UserData {
  id: string
  email: string
  name: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: string
  stock: number
  imageUrl: string | null
  categoryId: string
  active: boolean
  createdAt: string
  updatedAt: string
  category?: Category
}

export interface CartItem {
  id: string
  cartId: string
  productId: string
  quantity: number
  createdAt: string
  updatedAt: string
  product?: Product
}

export interface Cart {
  id: string
  userId: string
  createdAt: string
  updatedAt: string
  items: CartItem[]
}

export interface Address {
  id: string
  userId: string
  street: string
  number: string
  complement: string | null
  neighborhood: string
  city: string
  state: string
  zipCode: string
  country: string
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: string
  product?: Product
}

export interface Order {
  id: string
  userId: string
  addressId: string
  status: OrderStatus
  total: string
  createdAt: string
  updatedAt: string
  items?: OrderItem[]
  address?: Address
}

export interface AuthTokenPayload {
  userId: string
  email: string
  role: UserRole
}

export interface PaginationParams {
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
