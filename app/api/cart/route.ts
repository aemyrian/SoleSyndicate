import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { v4 as uuidv4 } from 'uuid'
import { saveCartToDatabase, getCartFromDatabase, deleteCartFromDatabase } from '../../../lib/database'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const sessionId = cookieStore.get('cart-session-id')?.value
    
    if (!sessionId) {
      return NextResponse.json({ cart: null })
    }
    
    const cartData = await getCartFromDatabase(sessionId)
    return NextResponse.json({ cart: cartData })
  } catch (error) {
    console.error('Error getting cart:', error)
    return NextResponse.json({ error: 'Failed to get cart' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = cookies()
    let sessionId = cookieStore.get('cart-session-id')?.value
    
    // Create new session if doesn't exist
    if (!sessionId) {
      sessionId = uuidv4()
    }
    
    const cartData = await request.json()
    const success = await saveCartToDatabase(sessionId, cartData)
    
    if (!success) {
      return NextResponse.json({ error: 'Failed to save cart' }, { status: 500 })
    }
    
    // Set cookie with session ID
    const response = NextResponse.json({ success: true, sessionId })
    response.cookies.set('cart-session-id', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })
    
    return response
  } catch (error) {
    console.error('Error saving cart:', error)
    return NextResponse.json({ error: 'Failed to save cart' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const sessionId = cookieStore.get('cart-session-id')?.value
    
    if (sessionId) {
      await deleteCartFromDatabase(sessionId)
    }
    
    const response = NextResponse.json({ success: true })
    response.cookies.delete('cart-session-id')
    
    return response
  } catch (error) {
    console.error('Error clearing cart:', error)
    return NextResponse.json({ error: 'Failed to clear cart' }, { status: 500 })
  }
} 