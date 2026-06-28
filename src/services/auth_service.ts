import jwt from 'jsonwebtoken'
import { prisma } from '@/lib/prisma'

interface GenerateTokenResult {
  token: string
  clientId: string
  expiresAt: string
}

class AuthTokenService {
  private readonly jwtSecret: string
  private readonly clientCredentials: Map<string, string>

  private constructor(jwtSecret: string, clientCredentials: Map<string, string>) {
    this.jwtSecret = jwtSecret
    this.clientCredentials = clientCredentials
  }

  static create(): AuthTokenService {
    const jwtSecret = process.env.JWT_SECRET ?? ''
    if (jwtSecret.length < 32) {
      throw new Error('JWT_SECRET should have 32+ characters')
    }

    const clientId = process.env.CLIENT_ID_1
    const secret = process.env.SECRET_1

    if (!clientId || !secret) {
      throw new Error('CLIENT_ID_1 and SECRET_1 must be set in environment')
    }

    const clientCredentials = new Map<string, string>([[clientId, secret]])

    return new AuthTokenService(jwtSecret, clientCredentials)
  }

  async generateToken(clientId: string, clientSecret: string): Promise<GenerateTokenResult> {
    const storedSecret = this.clientCredentials.get(clientId)
    if (!storedSecret || storedSecret !== clientSecret) {
      throw new Error('invalid client_id or secret')
    }

    const expiration = new Date(Date.now() + 24 * 60 * 60 * 1000)

    const tokenString = jwt.sign(
      { client_id: clientId },
      this.jwtSecret,
      { algorithm: 'HS256', expiresIn: '24h' },
    )

    await prisma.$executeRaw`
      INSERT INTO public.auth_tokens (client_id, jwt_token, expires_at)
      VALUES (${clientId}, ${tokenString}, ${expiration})
    `

    return { token: tokenString, clientId, expiresAt: expiration.toISOString() }
  }

  async validateToken(tokenString: string): Promise<void> {
    let exists: boolean
    try {
      const rows = await prisma.$queryRaw<[{ exists: boolean }]>`
        SELECT EXISTS (
          SELECT 1 FROM public.auth_tokens
          WHERE jwt_token = ${tokenString}
            AND expires_at > now()
        )
      `
      exists = rows[0].exists
    } catch {
      throw new Error('invalid token or expired')
    }

    if (!exists) {
      throw new Error('invalid token or expired')
    }

    try {
      jwt.verify(tokenString, this.jwtSecret, { algorithms: ['HS256'] })
    } catch {
      throw new Error('invalid token or expired')
    }
  }

  async getValidToken(clientId: string): Promise<string | null> {
    const rows = await prisma.$queryRaw<[{ jwt_token: string }]>`
      SELECT jwt_token FROM public.auth_tokens
      WHERE client_id = ${clientId}
        AND expires_at > now()
      ORDER BY created_at DESC
      LIMIT 1
    `

    return rows[0]?.jwt_token ?? null
  }
}

export default AuthTokenService
