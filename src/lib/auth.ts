import jwt from 'jsonwebtoken'
import { AuthTokenPayload, UserRole } from '@/types'

const JWT_SECRET = process.env.JWT_SECRET!
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '24h'

export function signToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions)
}

export function verifyToken(token: string): AuthTokenPayload {
  return jwt.verify(token, JWT_SECRET) as AuthTokenPayload
}

export function extractTokenFromHeader(authHeader: string | null): string {
  if (!authHeader) {
    throw new ApiError('Authentication required', 401)
  }
  return authHeader.replace('Bearer ', '')
}

export function getAuthPayload(authHeader: string | null): AuthTokenPayload {
  const token = extractTokenFromHeader(authHeader)
  try {
    return verifyToken(token)
  } catch {
    throw new ApiError('Invalid or expired token', 401)
  }
}

export function requireRole(payload: AuthTokenPayload, role: UserRole): void {
  if (payload.role !== role) {
    throw new ApiError('Forbidden: insufficient permissions', 403)
  }
}

export class ApiError extends Error {
  constructor(
    public readonly message: string,
    public readonly status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}
