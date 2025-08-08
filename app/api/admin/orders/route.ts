import { NextRequest, NextResponse } from 'next/server'
import { deleteOrder } from '../../../../lib/database'

export async function GET(request: NextRequest) {
  try {
    const { getOrders } = await import('../../../../lib/database')
    const orders = await getOrders()
    
    return NextResponse.json({ 
      success: true, 
      orders: orders 
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to fetch orders' 
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const order = await request.json()
    
    const { saveOrder } = await import('../../../../lib/database')
    const savedOrder = await saveOrder(order)
    
    if (savedOrder) {
      return NextResponse.json({ 
        success: true, 
        message: 'Order saved successfully',
        order: savedOrder
      })
    } else {
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to save order' 
      }, { status: 500 })
    }
  } catch (error) {
    console.error('Error saving order:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to save order' 
    }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('id')
    
    if (!orderId) {
      return NextResponse.json({ 
        success: false, 
        message: 'Order ID is required' 
      }, { status: 400 })
    }
    
    const success = await deleteOrder(orderId)
    
    if (success) {
      return NextResponse.json({ 
        success: true, 
        message: 'Order deleted successfully' 
      })
    } else {
      return NextResponse.json({ 
        success: false, 
        message: 'Failed to delete order' 
      }, { status: 500 })
    }
  } catch (error) {
    console.error('Error deleting order:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to delete order' 
    }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get('id')
    const updateData = await request.json()
    
    if (!orderId) {
      return NextResponse.json({ 
        success: false, 
        message: 'Order ID is required' 
      }, { status: 400 })
    }
    
    // Handle status updates
    if (updateData.status) {
      const { updateOrderStatus } = await import('../../../../lib/database')
      const success = await updateOrderStatus(orderId, updateData.status)
      
      if (success) {
        return NextResponse.json({ 
          success: true, 
          message: 'Order status updated successfully' 
        })
      } else {
        return NextResponse.json({ 
          success: false, 
          message: 'Failed to update order status' 
        }, { status: 500 })
      }
    }
    
    // Handle profile image updates
    if (updateData.profileImage) {
      const { updateOrderProfileImage } = await import('../../../../lib/database')
      const success = await updateOrderProfileImage(orderId, updateData.profileImage)
      
      if (success) {
        return NextResponse.json({ 
          success: true, 
          message: 'Order profile image updated successfully' 
        })
      } else {
        return NextResponse.json({ 
          success: false, 
          message: 'Failed to update order profile image' 
        }, { status: 500 })
      }
    }
    
    // Handle payment status updates
    if (updateData.subscription_paid !== undefined || updateData.one_time_paid !== undefined || updateData.paymentStatus) {
      const { updateOrderPaymentStatus } = await import('../../../../lib/database')
      const success = await updateOrderPaymentStatus(orderId, updateData)
      
      if (success) {
        return NextResponse.json({ 
          success: true, 
          message: 'Order payment status updated successfully' 
        })
      } else {
        return NextResponse.json({ 
          success: false, 
          message: 'Failed to update order payment status' 
        }, { status: 500 })
      }
    }
    
    return NextResponse.json({ 
      success: false, 
      message: 'No valid update data provided' 
    }, { status: 400 })
    
  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to update order' 
    }, { status: 500 })
  }
} 