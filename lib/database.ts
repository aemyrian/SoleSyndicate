import { supabase } from './supabase'

export interface Order {
  id: string
  timestamp: string
  contactType: string
  contactUsername: string
  name: string
  aesthetic: string
  services: string[]
  selectedTools: string[]
  subscriptionTier: string
  selectedServices: { [key: string]: number }
  selectedResources: string[]
  totalAmount: number
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  profileImage?: string | null
  stripeSessionId?: string | null
  stripeSubscriptionId?: string | null
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'partial' | 'complete' | null
  subscriptionPaid?: boolean
  oneTimePaid?: boolean
}

// Check and create profile-images bucket if it doesn't exist
export async function ensureProfileImagesBucket(): Promise<boolean> {
  try {
    console.log('Checking if profile-images bucket exists...')
    
    // Try to list files in the bucket to see if it exists
    const { data, error } = await supabase.storage
      .from('profile-images')
      .list('', { limit: 1 })
    
    if (error) {
      console.log('Bucket does not exist, creating it...')
      // Try to create the bucket
      const { error: createError } = await supabase.storage
        .createBucket('profile-images', {
          public: true,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
          fileSizeLimit: 5242880 // 5MB
        })
      
      if (createError) {
        console.error('Error creating bucket:', createError)
        return false
      }
      
      console.log('Bucket created successfully')
      return true
    }
    
    console.log('Bucket exists')
    return true
  } catch (error) {
    console.error('Error checking bucket:', error)
    return false
  }
}

// Upload profile image to Supabase Storage
export async function uploadProfileImage(file: File, orderId: string): Promise<string | null> {
  try {
    console.log('Starting image upload for order:', orderId)
    
    // Ensure the bucket exists
    const bucketExists = await ensureProfileImagesBucket()
    if (!bucketExists) {
      console.error('Failed to ensure profile-images bucket exists')
      return null
    }
    
    const fileExt = file.name.split('.').pop()
    const fileName = `${orderId}-${Date.now()}.${fileExt}`
    
    console.log('Uploading to bucket: profile-images, filename:', fileName)
    const { data, error } = await supabase.storage
      .from('profile-images')
      .upload(fileName, file)
    
    if (error) {
      console.error('Error uploading image:', error)
      return null
    }
    
    console.log('Image uploaded successfully, getting public URL...')
    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('profile-images')
      .getPublicUrl(fileName)
    
    console.log('Public URL generated:', publicUrl)
    return publicUrl
  } catch (error) {
    console.error('Error uploading image:', error)
    return null
  }
}

// Save order to database
export async function saveOrder(order: Omit<Order, 'id'>): Promise<Order | null> {
  try {
    // Convert camelCase to snake_case for database
    const dbOrder = {
      contact_type: order.contactType,
      contact_username: order.contactUsername,
      name: order.name,
      aesthetic: order.aesthetic,
      services: order.services,
      selected_tools: order.selectedTools,
      subscription_tier: order.subscriptionTier,
      selected_services: order.selectedServices,
      selected_resources: order.selectedResources,
      total_amount: order.totalAmount,
      status: order.status,
      profile_image: order.profileImage,
      stripe_session_id: order.stripeSessionId,
      stripe_subscription_id: order.stripeSubscriptionId,
      payment_status: order.paymentStatus,
      subscription_paid: order.subscriptionPaid,
      one_time_paid: order.oneTimePaid
    }
    
    const { data, error } = await supabase
      .from('orders')
      .insert([dbOrder])
      .select()
      .single()
    
    if (error) {
      console.error('Error saving order:', error)
      return null
    }
    
    // Convert snake_case back to camelCase for frontend
    return {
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
  } catch (error) {
    console.error('Error saving order:', error)
    return null
  }
}

// Get all orders
export async function getOrders(): Promise<Order[]> {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('timestamp', { ascending: false })
    
    if (error) {
      console.error('Error fetching orders:', error)
      return []
    }
    
    // Convert snake_case to camelCase for frontend
    return (data || []).map(order => ({
      id: order.id,
      timestamp: order.timestamp,
      contactType: order.contact_type,
      contactUsername: order.contact_username,
      name: order.name,
      aesthetic: order.aesthetic,
      services: order.services,
      selectedTools: order.selected_tools,
      subscriptionTier: order.subscription_tier,
      selectedServices: order.selected_services,
      selectedResources: order.selected_resources,
      totalAmount: order.total_amount,
      status: order.status,
      profileImage: order.profile_image,
      stripeSessionId: order.stripe_session_id,
      stripeSubscriptionId: order.stripe_subscription_id,
      paymentStatus: order.payment_status,
      subscriptionPaid: order.subscription_paid,
      oneTimePaid: order.one_time_paid
    }))
  } catch (error) {
    console.error('Error fetching orders:', error)
    return []
  }
}

// Update order status
export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
    
    if (error) {
      console.error('Error updating order status:', error)
      return false
    }
    
    return true
  } catch (error) {
    console.error('Error updating order status:', error)
    return false
  }
}

// Delete order
export async function deleteOrder(orderId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', orderId)
    
    if (error) {
      console.error('Error deleting order:', error)
      return false
    }
    
    return true
  } catch (error) {
    console.error('Error deleting order:', error)
    return false
  }
}

// Update order profile image
export async function updateOrderProfileImage(orderId: string, profileImage: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('orders')
      .update({ profile_image: profileImage })
      .eq('id', orderId)
    
    if (error) {
      console.error('Error updating order profile image:', error)
      return false
    }
    
    return true
  } catch (error) {
    console.error('Error updating order profile image:', error)
    return false
  }
}

// Update order payment status
export async function updateOrderPaymentStatus(orderId: string, updateData: any): Promise<boolean> {
  try {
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
    
    const { error } = await supabase
      .from('orders')
      .update(updateFields)
      .eq('id', orderId)
    
    if (error) {
      console.error('Error updating order payment status:', error)
      return false
    }
    
    return true
  } catch (error) {
    console.error('Error updating order payment status:', error)
    return false
  }
} 

// Cart management functions
export async function saveCartToDatabase(sessionId: string, cartData: any): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('carts')
      .upsert({
        session_id: sessionId,
        cart_data: cartData,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'session_id'
      })

    if (error) {
      console.error('Error saving cart to database:', error)
      return false
    }
    return true
  } catch (error) {
    console.error('Error saving cart to database:', error)
    return false
  }
}

export async function getCartFromDatabase(sessionId: string): Promise<any | null> {
  try {
    const { data, error } = await supabase
      .from('carts')
      .select('cart_data')
      .eq('session_id', sessionId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned
        return null
      }
      console.error('Error getting cart from database:', error)
      return null
    }

    return data?.cart_data || null
  } catch (error) {
    console.error('Error getting cart from database:', error)
    return null
  }
}

export async function deleteCartFromDatabase(sessionId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('carts')
      .delete()
      .eq('session_id', sessionId)

    if (error) {
      console.error('Error deleting cart from database:', error)
      return false
    }
    return true
  } catch (error) {
    console.error('Error deleting cart from database:', error)
    return false
  }
} 