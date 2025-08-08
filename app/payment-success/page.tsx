'use client'

import { useEffect, useState, useRef, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [orderDetails, setOrderDetails] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const processingRef = useRef(false)

  useEffect(() => {
    if (sessionId && !processingRef.current) {
      processingRef.current = true
      processPayment()
    } else if (!sessionId) {
      setIsProcessing(false)
    }
  }, [sessionId])

  const processPayment = async () => {
    try {
      console.log('Starting payment processing for session:', sessionId)
      
      // Step 1: Get cart data from database
      const cartResponse = await fetch('/api/cart')
      const cartResult = await cartResponse.json()
      
      if (!cartResult.cart) {
        console.error('No cart data found')
        setError('No order data found. Please try again.')
        setIsProcessing(false)
        return
      }
  
      const userData = cartResult.cart
      console.log('Processing payment for userData:', userData)
      
      // Step 2: Check if order already exists by session ID first
      const existingOrderBySession = await getOrderBySessionId(sessionId!)
      
      if (existingOrderBySession) {
        console.log('Found existing order by session ID:', existingOrderBySession.id)
        setOrderDetails(existingOrderBySession)
        await fetch('/api/cart', { method: 'DELETE' })
        setIsProcessing(false)
        return
      }
      
      // Step 3: Check if order exists by contact info
      const existingOrder = await findExistingOrder(userData)
      
      if (existingOrder) {
        console.log('Found existing order by contact info, marking as complete:', existingOrder.id)
        // Update existing order to mark both payments as complete
        await updateOrderPaymentStatus(existingOrder.id, true, true)
        
        // Show success
        const updatedOrder = await getOrderById(existingOrder.id)
        setOrderDetails(updatedOrder)
        await fetch('/api/cart', { method: 'DELETE' })
        setIsProcessing(false)
      } else {
        console.log('Creating new order with complete payment status')
        
        // Final check: Make sure no order exists with this session ID
        const finalCheck = await getOrderBySessionId(sessionId!)
        if (finalCheck) {
          console.log('Order already exists with this session ID:', finalCheck.id)
          setOrderDetails(finalCheck)
          await fetch('/api/cart', { method: 'DELETE' })
          setIsProcessing(false)
          return
        }
        
        // Create new order with both payments marked as complete
        await createOrderWithCompletePayment(userData, sessionId!)
        
        // Show success
        const newOrder = await getOrderBySessionId(sessionId!)
        setOrderDetails(newOrder)
        await fetch('/api/cart', { method: 'DELETE' })
        setIsProcessing(false)
      }
    } catch (error) {
      console.error('Error processing payment:', error)
      setError('There was an error processing your payment. Please contact support.')
      setIsProcessing(false)
    }
  }

  const findExistingOrder = async (userData: any) => {
    try {
      const response = await fetch('/api/admin/orders')
      const result = await response.json()
      const orders = result.orders || []
      
      return orders.find((order: any) => 
        order.contactUsername === userData.contactUsername && 
        order.contactType === userData.contactType
      )
    } catch (error) {
      console.error('Error finding existing order:', error)
      return null
    }
  }

  const updateOrderPaymentStatus = async (orderId: string, isSubscriptionPaid: boolean, isOneTimePaid: boolean) => {
    try {
      const updateData = {
        subscription_paid: isSubscriptionPaid,
        one_time_paid: isOneTimePaid
      }
      
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      })
      
      if (!response.ok) {
        throw new Error('Failed to update payment status')
      }
      
      const result = await response.json()
      
      // Send email notification for completed order
      try {
        await fetch('/api/send-order-notification', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ orderData: result }),
        })
        console.log('Order completion notification sent successfully')
      } catch (emailError) {
        console.error('Failed to send order completion notification:', emailError)
        // Don't fail the update if email fails
      }
      
      return result
    } catch (error) {
      console.error('Error updating payment status:', error)
      throw error
    }
  }

  const getOrderById = async (orderId: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`)
      if (!response.ok) {
        throw new Error('Failed to get order')
      }
      return await response.json()
    } catch (error) {
      console.error('Error getting order:', error)
      throw error
    }
  }

  const getOrderBySessionId = async (sessionId: string) => {
    try {
      const response = await fetch('/api/admin/orders')
      const result = await response.json()
      const orders = result.orders || []
      return orders.find((order: any) => order.stripeSessionId === sessionId)
    } catch (error) {
      console.error('Error getting order by session ID:', error)
      throw error
    }
  }

  const createOrderWithCompletePayment = async (userData: any, sessionId: string) => {
    try {
      console.log('Creating order with session ID:', sessionId)
      
      // Handle profile image upload if present
      let profileImageUrl = null
      if (userData.profileImage && userData.profileImage.startsWith('data:image/')) {
        console.log('Processing profile image upload...')
        profileImageUrl = await uploadProfileImageFromBase64(userData.profileImage, sessionId)
        console.log('Profile image uploaded:', profileImageUrl)
      }

      const orderData = {
        timestamp: new Date().toISOString(),
        contactType: userData.contactType || 'discord',
        contactUsername: userData.contactUsername || '',
        name: userData.name || 'Not specified',
        aesthetic: userData.aesthetic || 'Not selected',
        services: userData.services || [],
        selectedTools: userData.selectedTools || [],
        subscriptionTier: userData.subscriptionTier && userData.subscriptionTier !== 'None selected' ? userData.subscriptionTier : 'None selected',
        selectedServices: userData.selectedServices || {},
        selectedResources: userData.selectedResources || [],
        totalAmount: calculateTotal(userData),
        status: 'processing' as const,
        profileImage: profileImageUrl,
        stripeSessionId: sessionId,
        paymentStatus: 'pending',
        subscription_paid: true,
        one_time_paid: true
      }
      
      console.log('Creating order with data:', orderData)
      
      const response = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('Order creation failed:', errorText)
        throw new Error(`Failed to create order: ${errorText}`)
      }
      
      const result = await response.json()
      console.log('Order created successfully:', result)
      
      // Send email notification for new order
      try {
        await fetch('/api/send-order-notification', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ orderData: result }),
        })
        console.log('Order notification sent successfully')
      } catch (emailError) {
        console.error('Failed to send order notification:', emailError)
        // Don't fail the order creation if email fails
      }
      
      return result
    } catch (error) {
      console.error('Error creating order:', error)
      throw error
    }
  }

  const uploadProfileImageFromBase64 = async (base64Data: string, sessionId: string): Promise<string | null> => {
    try {
      // Convert base64 to File
      const response = await fetch(base64Data)
      const blob = await response.blob()
      
      // Create a file from the blob
      const file = new File([blob], `profile-${sessionId}.jpg`, { type: 'image/jpeg' })
      
      // Upload to Supabase Storage
      const formData = new FormData()
      formData.append('file', file)
      formData.append('sessionId', sessionId)
      
      const uploadResponse = await fetch('/api/upload-profile-image', {
        method: 'POST',
        body: formData,
      })
      
      if (!uploadResponse.ok) {
        console.error('Failed to upload profile image')
        return null
      }
      
      const { imageUrl } = await uploadResponse.json()
      return imageUrl
    } catch (error) {
      console.error('Error uploading profile image:', error)
      return null
    }
  }

  const calculateOneTimeTotal = (userData: any): number => {
    let total = 0
    
    // Add one-time services
    if (userData.selectedServices) {
      Object.entries(userData.selectedServices).forEach(([serviceId, quantity]) => {
        const servicePrices = {
          '3-ads': 5, '5-ads': 10, '7-ads': 15, '9-ads': 20,
          '11-ads': 25, '13-ads': 30, '15-ads': 35,
          'picture-desc-bundle': 25, 'written-ads-only': 15, 'premium-bundle': 50,
        }
        total += (servicePrices[serviceId as keyof typeof servicePrices] || 0) * (quantity as number)
      })
    }
    
    // Add tools
    if (userData.selectedTools) {
      const toolPrices = {
        'service-menu': 10, 'profile-card': 0, 'landing-page': 0, 'bio': 0,
      }
      userData.selectedTools.forEach((toolId: string) => {
        total += toolPrices[toolId as keyof typeof toolPrices] || 0
      })
    }
    
    // Add resources
    if (userData.selectedResources) {
      const resourcePrices = {
        'book': 29, 'course-basic': 99, 'course-advanced': 199, 'templates': 49,
      }
      userData.selectedResources.forEach((resourceId: string) => {
        total += resourcePrices[resourceId as keyof typeof resourcePrices] || 0
      })
    }
    
    return total
  }

  const calculateTotal = (userData: any): number => {
    let total = 0
    
    // Subscription total
    if (userData.subscriptionTier && userData.subscriptionTier !== 'None selected') {
      const subscriptionPrices = {
        verified: 2, gold: 3, platinum: 4, diamond: 5
      }
      total += subscriptionPrices[userData.subscriptionTier as keyof typeof subscriptionPrices] || 0
    }
    
    // One-time services total
    total += calculateOneTimeTotal(userData)
    
    return total
  }

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <div className="animate-spin mx-auto w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"></div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Processing Payment...
            </h1>
            <p className="text-gray-600">
              Please wait while we confirm your payment and save your order.
            </p>
          </motion.div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            {/* Error Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6"
            >
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Payment Processing Error
            </h1>
            
            <p className="text-gray-600 mb-6">
              {error}
            </p>

            <div className="space-y-4">
              <Link
                href="/"
                className="block w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Return to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6"
          >
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Payment Successful!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Thank you for your order. We've received your payment and will begin working on your project soon.
          </p>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-500 mb-2">Session ID</p>
            <p className="text-xs font-mono text-gray-700 break-all">{sessionId}</p>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• We'll contact you within 24 hours</li>
                <li>• Project timeline will be shared</li>
                <li>• Regular updates throughout the process</li>
              </ul>
            </div>

            <Link
              href="/"
              className="block w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Return to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  )
} 