import { NextResponse } from 'next/server'
import { hashPassword, generateToken } from '@/lib/auth'

const users = []

export async function POST(request) {
  try {
    const { email, password, name } = await request.json()

    if (users.find(u => u.email === email)) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    const hashedPassword = await hashPassword(password)

    const user = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      name
    }

    users.push(user)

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