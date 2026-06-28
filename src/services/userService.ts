import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { ApiError, signToken } from '@/lib/auth'
import { UserData } from '@/types'

interface DbUser {
  id: string
  email: string
  password: string
  name: string
  role: string
  created_at: Date
  updated_at: Date
}

interface RegisterInput {
  email: string
  password: string
  name: string
}

interface LoginInput {
  email: string
  password: string
}

interface AuthResult {
  token: string
  user: UserData
}

function sanitize(u: DbUser): UserData {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role as UserData['role'],
    createdAt: u.created_at.toISOString(),
    updatedAt: u.updated_at.toISOString(),
  }
}

export async function registerUser(input: RegisterInput): Promise<AuthResult> {
  const [existing] = await prisma.$queryRaw<DbUser[]>`
    SELECT id FROM public.users WHERE email = ${input.email}
  `
  if (existing) throw new ApiError('Email already in use', 409)

  const hashedPassword = await bcrypt.hash(input.password, 12)

  const [user] = await prisma.$queryRaw<DbUser[]>`
    INSERT INTO public.users (email, password, name)
    VALUES (${input.email}, ${hashedPassword}, ${input.name})
    RETURNING *
  `

  const token = signToken({ userId: user.id, email: user.email, role: user.role as UserData['role'] })
  return { token, user: sanitize(user) }
}

export async function loginUser(input: LoginInput): Promise<AuthResult> {
  const [user] = await prisma.$queryRaw<DbUser[]>`
    SELECT * FROM public.users WHERE email = ${input.email}
  `
  if (!user) throw new ApiError('Invalid credentials', 401)

  const match = await bcrypt.compare(input.password, user.password)
  if (!match) throw new ApiError('Invalid credentials', 401)

  const token = signToken({ userId: user.id, email: user.email, role: user.role as UserData['role'] })
  return { token, user: sanitize(user) }
}

export async function getUserById(userId: string): Promise<UserData> {
  const [user] = await prisma.$queryRaw<DbUser[]>`
    SELECT * FROM public.users WHERE id = ${userId}
  `
  if (!user) throw new ApiError('User not found', 404)
  return sanitize(user)
}
