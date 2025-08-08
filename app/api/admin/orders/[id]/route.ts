import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '../../../../../lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', params.id)
      .single()
    
    if (error) {
      console.error('Error fetching order:', error)
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }
    
    // Convert snake_case to camelCase for frontend
    const order = {
      id: data.id,
      timestamp: data.timestamp,
      contactType: data.contact_type,
      contactUsername: data.contact_username,
      name: data.name,
      aesthetic: data.aesthetic,
      services: data.services,
      selectedTools: data.selected_tools,
      subscriptionTier: data.subscription_tier,
      selectedServices: data.selected_services,
      selectedResources: data.selected_resources,
      totalAmount: data.total_amount,
      status: data.status,
      profileImage: data.profile_image,
      stripeSessionId: data.stripe_session_id,
      stripeSubscriptionId: data.stripe_subscription_id,
      paymentStatus: data.payment_status,
      subscriptionPaid: data.subscription_paid,
      oneTimePaid: data.one_time_paid
    }
    
    return NextResponse.json(order)
  } catch (error) {
    console.error('Error in GET /api/admin/orders/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const updateData = await request.json()
    
    // Prepare update fields
    const updateFields: any = {}
    
    if (updateData.subscription_paid !== undefined) {
      updateFields.subscription_paid = updateData.subscription_paid
    }
    
    if (updateData.one_time_paid !== undefined) {
      updateFields.one_time_paid = updateData.one_time_paid
    }
    
    if (updateData.paymentStatus) {
      updateFields.payment_status = updateData.paymentStatus
    }
    
    if (Object.keys(updateFields).length === 0) {
      return NextResponse.json({ error: 'No valid update data provided' }, { status: 400 })
    }
    
    const { data, error } = await supabase
      .from('orders')
      .update(updateFields)
      .eq('id', params.id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating order:', error)
      return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
    }
    
    // Convert snake_case to camelCase for response
    const updatedOrder = {
      id: data.id,
      timestamp: data.timestamp,
      contactType: data.contact_type,
      contactUsername: data.contact_username,
      name: data.name,
      aesthetic: data.aesthetic,
      services: data.services,
      selectedTools: data.selected_tools,
      subscriptionTier: data.subscription_tier,
      selectedServices: data.selected_services,
      selectedResources: data.selected_resources,
      totalAmount: data.total_amount,
      status: data.status,
      profileImage: data.profile_image,
      stripeSessionId: data.stripe_session_id,
      stripeSubscriptionId: data.stripe_subscription_id,
      paymentStatus: data.payment_status,
      subscriptionPaid: data.subscription_paid,
      oneTimePaid: data.one_time_paid
    }
    
    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error('Error in PATCH /api/admin/orders/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
} 