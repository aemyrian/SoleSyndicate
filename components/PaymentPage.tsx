'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getStripe } from '../lib/stripe'

interface PaymentPageProps {
  userData: any
  updateUserData: (data: any) => void
  prevStep: () => void
  setCurrentStep: (step: number) => void
}

export default function PaymentPage({ userData, updateUserData, prevStep, setCurrentStep }: PaymentPageProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')
  const [cartData, setCartData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load cart data from session and check payment status on component mount
  useEffect(() => {
    const loadCartAndCheckPayment = async () => {
      try {
        // Get cart data from database
        const cartResponse = await fetch('/api/cart')
        const cartResult = await cartResponse.json()
        
        if (cartResult.cart) {
          setCartData(cartResult.cart)
          console.log('Cart data loaded:', cartResult.cart)
          
          // Check payment status from database
          const response = await fetch('/api/admin/orders')
          const result = await response.json()
          const orders = result.orders || []
          console.log('All orders from database:', orders)
          
          const existingOrder = orders.find((order: any) => 
            order.contactUsername === cartResult.cart.contactUsername && 
            order.contactType === cartResult.cart.contactType
          )
          
          if (existingOrder) {
            console.log('Found existing order:', existingOrder)
            console.log('Payment status - subscriptionPaid:', existingOrder.subscriptionPaid, 'oneTimePaid:', existingOrder.oneTimePaid)
          } else {
            console.log('No existing order found for:', cartResult.cart.contactUsername)
          }
        }
      } catch (error) {
        console.error('Error loading cart and checking payment status:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadCartAndCheckPayment()
  }, [])

  const calculateSubscriptionTotal = () => {
    const data = cartData || userData
    if (!data.subscriptionTier) return 0
    const subscriptionPrices = {
      verified: 2,
      gold: 3,
      platinum: 4,
      diamond: 5
    }
    return subscriptionPrices[data.subscriptionTier as keyof typeof subscriptionPrices] || 0
  }

  const calculateOneTimeTotal = () => {
    const data = cartData || userData
    let total = 0
    
    // Add one-time services
    if (data.selectedServices) {
      Object.entries(data.selectedServices).forEach(([serviceId, quantity]) => {
        const servicePrices = {
          '3-ads': 5,
          '5-ads': 10,
          '7-ads': 15,
          '9-ads': 20,
          '11-ads': 25,
          '13-ads': 30,
          '15-ads': 35,
          'picture-desc-bundle': 25,
          'written-ads-only': 15,
          'premium-bundle': 50,
        }
        total += (servicePrices[serviceId as keyof typeof servicePrices] || 0) * (quantity as number)
      })
    }
    
    // Add tools
    if (data.selectedTools) {
      data.selectedTools.forEach((toolId: string) => {
        const toolPrices = {
          'service-menu': 10,
          'profile-card': 0,
          'landing-page': 0,
          'bio': 0,
        }
        total += toolPrices[toolId as keyof typeof toolPrices] || 0
      })
    }
    
    // Add resources
    if (data.selectedResources) {
      data.selectedResources.forEach((resourceId: string) => {
        const resourcePrices = {
          'book': 29,
          'course-basic': 99,
          'course-advanced': 199,
          'templates': 49,
        }
        total += resourcePrices[resourceId as keyof typeof resourcePrices] || 0
      })
    }
    
    return total
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    setError('')

    try {
      const data = cartData || userData
      // Save user data to session before payment
      await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const response = await fetch('/api/payments/create-combined-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userData: data,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create payment session')
      }

      const { sessionId, url } = await response.json()
      
      if (url) {
        window.location.href = url
      } else {
        throw new Error('No checkout URL received')
      }
    } catch (error) {
      console.error('Payment error:', error)
      setError('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const subscriptionTotal = calculateSubscriptionTotal()
  const oneTimeTotal = calculateOneTimeTotal()
  const data = cartData || userData
  const hasSubscription = data.subscriptionTier && data.subscriptionTier !== 'None selected' && data.subscriptionTier !== ''
  const hasOneTimeServices = oneTimeTotal > 0
  
  console.log('PaymentPage render data:', {
    cartData: cartData,
    userData: userData,
    data: data,
    hasSubscription,
    hasOneTimeServices,
    subscriptionTotal,
    oneTimeTotal,
  })
  


  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin mx-auto w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-4"></div>
          <p className="text-gray-600">Loading payment information...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Your Order
          </h1>
          <p className="text-xl text-gray-600">
            Review your selections and proceed to payment
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            {/* Subscription */}
            {hasSubscription && (
              <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">Subscription</h3>
                <p className="text-gray-600 capitalize">{data.subscriptionTier} Plan</p>
                <p className="text-lg font-semibold text-purple-600">
                  ${subscriptionTotal}/week
                </p>
              </div>
            )}

            {/* One-time Services */}
            {hasOneTimeServices && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">One-time Services</h3>
                
                {/* Services */}
                {data.selectedServices && Object.keys(data.selectedServices).length > 0 && (
                  <div className="space-y-2 mb-4">
                    {Object.entries(data.selectedServices).map(([serviceId, quantity]) => {
                      const servicePrices = {
                        '3-ads': 5,
                        '5-ads': 10,
                        '7-ads': 15,
                        '9-ads': 20,
                        '11-ads': 25,
                        '13-ads': 30,
                        '15-ads': 35,
                        'picture-desc-bundle': 25,
                        'written-ads-only': 15,
                        'premium-bundle': 50,
                      }
                      const price = servicePrices[serviceId as keyof typeof servicePrices] || 0
                      const total = price * (quantity as number)
                      
                      return (
                        <div key={serviceId} className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-700 capitalize">
                            {serviceId.replace('-', ' ')} (x{quantity as number})
                          </span>
                          <span className="font-semibold">${total}</span>
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Tools */}
                {data.selectedTools && data.selectedTools.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {data.selectedTools.map((toolId: string) => {
                      const toolPrices = {
                        'service-menu': 10,
                        'profile-card': 0,
                        'landing-page': 0,
                        'bio': 0,
                      }
                      const price = toolPrices[toolId as keyof typeof toolPrices] || 0
                      
                      return (
                        <div key={toolId} className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-700 capitalize">
                            {toolId.replace('-', ' ')}
                          </span>
                          <span className="font-semibold">${price}</span>
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Resources */}
                {data.selectedResources && data.selectedResources.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {data.selectedResources.map((resourceId: string) => {
                      const resourcePrices = {
                        'book': 29,
                        'course-basic': 99,
                        'course-advanced': 199,
                        'templates': 49,
                      }
                      const price = resourcePrices[resourceId as keyof typeof resourcePrices] || 0
                      
                      return (
                        <div key={resourceId} className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-700 capitalize">
                            {resourceId.replace('-', ' ')}
                          </span>
                          <span className="font-semibold">${price}</span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Brand Details */}
            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-3">Brand Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">{data.name || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Aesthetic:</span>
                  <span className="font-medium capitalize">{data.aesthetic || 'Not selected'}</span>
                </div>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-3 pt-4 border-t border-gray-200">
              {hasSubscription && (
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-purple-600">Subscription Total:</span>
                  <span className="text-lg font-bold text-purple-600">${subscriptionTotal}/week</span>
                </div>
              )}
              {hasOneTimeServices && (
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-blue-600">One-time Services Total:</span>
                  <span className="text-lg font-bold text-blue-600">${oneTimeTotal}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Payment Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment</h2>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              {/* Payment Button */}
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full font-semibold py-4 px-6 rounded-xl transition-all duration-200 ${
                  isProcessing
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {isProcessing 
                  ? 'Processing...' 
                  : `Pay Total $${subscriptionTotal + oneTimeTotal}`
                }
              </button>

              {/* Back Button */}
              <button
                onClick={prevStep}
                className="w-full bg-gray-100 text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-200 transition-all duration-200"
              >
                Back to Review
              </button>
            </div>

            {/* Payment Info */}
            <div className="mt-8 p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-blue-900 mb-2">Payment Information</h3>
              <p className="text-sm text-blue-700">
                Click the payment button above to complete your order securely through Stripe. This includes both your subscription and one-time services in a single payment.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
} 