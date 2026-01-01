import { NextResponse } from 'next/server'
import { verifyPassword, generateToken } from '@/lib/auth'

// Demo user - email: demo@example.com, password: password123
const DEMO_USERS = [
  {
    id: '1',
    email: 'demo@example.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5lW7BpLnN.Dhy',
    name: 'Demo User'
  }
]

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    const user = DEMO_USERS.find(u => u.email === email)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const isValid = await verifyPassword(password, user.password)
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const token = generateToken(user.id)

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}