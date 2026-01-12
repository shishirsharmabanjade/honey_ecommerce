import { NextResponse } from 'next/server'
import connectDB from '../../../../lib/mongodb'
import Product from '../../../../models/Product'

// GET single product
export async function GET(request, { params }) {
  try {
    await connectDB()
    
    const product = await Product.findOne({ slug: params.slug })
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      product
    })
  } catch (error) {
    console.error('Get product error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}

// UPDATE product
export async function PUT(request, { params }) {
  try {
    await connectDB()
    
    const data = await request.json()
    
    // If name is changed, update slug
    let updateData = { ...data }
    if (data.name) {
      const newSlug = data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')
      updateData.slug = newSlug
    }
    
    const product = await Product.findOneAndUpdate(
      { slug: params.slug },
      updateData,
      { new: true, runValidators: true }
    )
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      product
    })
  } catch (error) {
    console.error('Update product error:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

// DELETE product
export async function DELETE(request, { params }) {
  try {
    await connectDB()
    
    const product = await Product.findOneAndDelete({ slug: params.slug })
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully'
    })
  } catch (error) {
    console.error('Delete product error:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}