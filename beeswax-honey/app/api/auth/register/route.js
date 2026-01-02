import { NextResponse } from 'next/server'
import { hashPassword, generateToken } from '../../../../lib/auth'
import connectDB from '../../../../lib/mongodb'
import User from "@/models/User";

export async function POST(request) {
  console.log('📝 Register API called')
  
  try {
    // Parse request body
    let body
    try {
      body = await request.json()
      console.log('📦 Request body:', { ...body, password: '***' })
    } catch (e) {
      console.error('❌ Failed to parse request body:', e)
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      )
    }

    const { email, password, name } = body

    // Validate input
    if (!email || !password || !name) {
      console.log('❌ Missing required fields')
      return NextResponse.json(
        { error: 'Please provide all fields' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      console.log('❌ Password too short')
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Connect to database
    console.log('🔌 Connecting to database...')
    await connectDB()
    console.log('✅ Database connected')

    // Check if user exists
    console.log('🔍 Checking if user exists...')
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    
    if (existingUser) {
      console.log('❌ User already exists')
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    console.log('🔐 Hashing password...')
    const hashedPassword = await hashPassword(password)

    // Create user
    console.log('👤 Creating user...')
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    })
    console.log('✅ User created:', user._id)

    // Generate token
    const token = generateToken(user._id.toString())

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name
      }
    }, { status: 201 })

  } catch (error) {
    console.error('💥 Registration error:', error)
    console.error('Error name:', error.name)
    console.error('Error message:', error.message)
    console.error('Error stack:', error.stack)
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}