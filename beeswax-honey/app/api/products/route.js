import { NextResponse } from 'next/server'
import connectDB from '../../../lib/mongodb'
import Product from '../../../models/Product'

export async function GET(request) {
  try {
    await connectDB()
    
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    
    let query = {}
    
    if (category) {
      query.category = category
    }
    
    if (featured === 'true') {
      query.featured = true
    }
    
    const products = await Product.find(query).sort({ createdAt: -1 })
    
    return NextResponse.json({
      success: true,
      products
    })
  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    await connectDB()
    
    const data = await request.json()
    
    // Create slug from name
    const slug = data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')
    
    const product = await Product.create({
      ...data,
      slug
    })
    
    return NextResponse.json({
      success: true,
      product
    }, { status: 201 })
  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}