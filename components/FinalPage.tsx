'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, User, MessageCircle, Send, PartyPopper, ShoppingCart } from 'lucide-react'
import { uploadProfileImage } from '../lib/database'

interface FinalPageProps {
  userData: any
  updateUserData: (data: any) => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function FinalPage({ userData, updateUserData, prevStep, setCurrentStep }: FinalPageProps) {
  const [contactType, setContactType] = useState(userData.contactType || 'discord')
  const [contactUsername, setContactUsername] = useState(userData.contactUsername || '')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // Update user data with contact information
      const updatedUserData = { ...userData, contactType, contactUsername }
      updateUserData(updatedUserData)
      
      // Save cart data to session
      await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUserData),
      })
      
      // Proceed to payment page
      setCurrentStep(7) // Go to payment page
    } catch (error) {
      console.error('Error saving cart to session:', error)
    }
  }

  const summaryItems = [
    { label: 'Brand Name', value: userData.name || 'Not specified' },
    { label: 'Aesthetic', value: userData.aesthetic || 'Not selected' },
    { label: 'Services', value: userData.services?.length ? userData.services.join(', ') : 'None selected' },
    { label: 'Selected Tools', value: userData.selectedTools?.length ? userData.selectedTools.length + ' tools' : 'None selected' },
    { label: 'Subscription Tier', value: userData.subscriptionTier || 'None selected' },
  ]

  // Calculate total cart value
  const calculateTotal = () => {
    let total = 0
    
    // Tools total
    const tools = [
      { id: 'service-menu', price: 10 },
      { id: 'profile-card', price: 0 },
      { id: 'landing-page', price: 0 },
      { id: 'bio', price: 0 }
    ]
    
    userData.selectedTools?.forEach((toolId: string) => {
      const tool = tools.find(t => t.id === toolId)
      if (tool) total += tool.price
    })
    
    // Services total
    if (userData.selectedServices) {
      const adPackages = [
        { id: '3-ads', price: 5 }, { id: '5-ads', price: 10 }, { id: '7-ads', price: 15 },
        { id: '9-ads', price: 20 }, { id: '11-ads', price: 25 }, { id: '13-ads', price: 30 },
        { id: '15-ads', price: 35 }
      ]
      const comboPackages = [
        { id: 'picture-desc-bundle', price: 25 },
        { id: 'written-ads-only', price: 15 },
        { id: 'premium-bundle', price: 50 }
      ]
      
      Object.entries(userData.selectedServices).forEach(([serviceId, quantity]) => {
        const adService = adPackages.find(s => s.id === serviceId)
        const comboService = comboPackages.find(s => s.id === serviceId)
        const service = adService || comboService
        if (service) total += service.price * (quantity as number)
      })
    }
    
    // Resources total
    const resources = [
      { id: 'book', price: 29 },
      { id: 'course-basic', price: 99 },
      { id: 'course-advanced', price: 199 },
      { id: 'templates', price: 49 }
    ]
    
    userData.selectedResources?.forEach((resourceId: string) => {
      const resource = resources.find(r => r.id === resourceId)
      if (resource) total += resource.price
    })
    
    return total
  }

  const cartTotal = calculateTotal()

  if (isSubmitted) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-white">
        {/* Sky Blue Background Layers */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-br from-sky-200/50 via-blue-100/40 to-transparent"></div>
          <div className="absolute bottom-0 right-0 w-full h-2/3 bg-gradient-to-tl from-cyan-200/50 via-sky-100/40 to-transparent"></div>
          <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-gradient-to-r from-sky-100/30 to-transparent"></div>
          <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-gradient-to-l from-cyan-100/30 to-transparent"></div>
        </div>
        
        <div className="relative space-y-8 px-6 py-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div className="flex items-center justify-center space-x-3 mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-16 h-16 bg-gradient-to-br from-blue-500 via-cyan-500 to-sky-500 rounded-2xl flex items-center justify-center shadow-2xl"
            >
              <CheckCircle className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
                You're All Set!
              </span>
            </h2>
          </div>
          
          <div className="card max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <PartyPopper className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Welcome to Sole Syndicate!</h3>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Thanks for working with Sole Syndicate to build your brand and grow your career. 
              We're excited to help you transform your presence into a powerful personal brand!
            </p>
            
            <div className="space-y-4 text-left">
              <div className="bg-sky-50/50 rounded-lg p-4">
                <h4 className="text-gray-900 font-semibold mb-2">What happens next?</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-sm">We'll review your selections and preferences</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-sm">Your tools and onboarding materials will be prepared</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-sm">We'll reach out within 24 hours to get started</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-sm">You'll receive access to our Discord community</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => window.location.reload()}
              className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25"
            >
              Start Over
            </button>
            <button
              onClick={() => window.open('https://discord.gg/example', '_blank')}
              className="group bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25"
            >
              Join Discord
            </button>
          </div>
        </motion.div>
      </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Sky Blue Background Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-br from-sky-200/50 via-blue-100/40 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-2/3 bg-gradient-to-tl from-cyan-200/50 via-sky-100/40 to-transparent"></div>
        <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-gradient-to-r from-sky-100/30 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-gradient-to-l from-cyan-100/30 to-transparent"></div>
      </div>
      
      <div className="relative space-y-8 px-6 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-14 h-14 bg-gradient-to-br from-blue-500 via-cyan-500 to-sky-500 rounded-2xl flex items-center justify-center shadow-2xl"
          >
            <span className="text-2xl">🎉</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
              You're Almost There!
            </span>
          </h2>
        </div>
        <p className="text-gray-600 text-lg">Submit your contact info to receive your tools and onboarding materials</p>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Selections Summary</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {summaryItems.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-gray-600">{item.label}:</span>
              <span className="text-gray-900 font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Cart Summary */}
      {cartTotal > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-center space-x-3 mb-6">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Your Cart Summary</h3>
          </div>
          
          <div className="space-y-4">
            {/* Tools */}
            {userData.selectedTools?.length > 0 && (
              <div>
                <h4 className="text-gray-900 font-medium mb-2">🛠️ Tools</h4>
                <div className="space-y-2">
                  {userData.selectedTools.map((toolId: string) => {
                    const tools = [
                      { id: 'service-menu', name: 'Service Menu', price: 10 },
                      { id: 'profile-card', name: 'Profile Card', price: 0 },
                      { id: 'landing-page', name: 'Landing Page', price: 0 },
                      { id: 'bio', name: 'Pre-Written Bio', price: 0 }
                    ]
                    const tool = tools.find(t => t.id === toolId)
                    return tool ? (
                      <div key={toolId} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{tool.name}</span>
                        <span className="text-gray-900 font-medium">${tool.price}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Services */}
            {userData.selectedServices && Object.keys(userData.selectedServices).length > 0 && (
              <div>
                <h4 className="text-gray-900 font-medium mb-2">💳 One-Time Services</h4>
                <div className="space-y-2">
                  {Object.entries(userData.selectedServices).map(([serviceId, quantity]) => {
                    const adPackages = [
                      { id: '3-ads', name: '3 Picture Ads', price: 5 },
                      { id: '5-ads', name: '5 Picture Ads', price: 10 },
                      { id: '7-ads', name: '7 Picture Ads', price: 15 },
                      { id: '9-ads', name: '9 Picture Ads', price: 20 },
                      { id: '11-ads', name: '11 Picture Ads', price: 25 },
                      { id: '13-ads', name: '13 Picture Ads', price: 30 },
                      { id: '15-ads', name: '15 Picture Ads', price: 35 }
                    ]
                    const comboPackages = [
                      { id: 'picture-desc-bundle', name: 'Picture + Description Bundle', price: 25 },
                      { id: 'written-ads-only', name: 'Written Ads Only', price: 15 },
                      { id: 'premium-bundle', name: 'Premium Growth Bundle', price: 50 }
                    ]
                    const service = adPackages.find(s => s.id === serviceId) || comboPackages.find(s => s.id === serviceId)
                    const quantityNum = quantity as number
                    return service ? (
                      <div key={serviceId} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{service.name} (x{quantityNum})</span>
                        <span className="text-gray-900 font-medium">${service.price * quantityNum}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Resources */}
            {userData.selectedResources?.length > 0 && (
              <div>
                <h4 className="text-gray-900 font-medium mb-2">📚 Resources</h4>
                <div className="space-y-2">
                  {userData.selectedResources.map((resourceId: string) => {
                    const resources = [
                      { id: 'book', name: 'How to Brand Yourself Online', price: 29 },
                      { id: 'course-basic', name: 'Brand Building Fundamentals', price: 99 },
                      { id: 'course-advanced', name: 'Advanced Growth Strategies', price: 199 },
                      { id: 'templates', name: 'Premium Template Pack', price: 49 }
                    ]
                    const resource = resources.find(r => r.id === resourceId)
                    return resource ? (
                      <div key={resourceId} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{resource.name}</span>
                        <span className="text-gray-900 font-medium">${resource.price}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Total */}
            <div className="border-t border-sky-200/50 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-900 font-semibold text-lg">Total Amount:</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${cartTotal}</span>
              </div>
              <p className="text-gray-600 text-sm mt-2">
                💳 Payment will be processed after you submit your contact information
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card max-w-md mx-auto"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center space-x-3 mb-4">
                             <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Contact Information</h3>
            </div>
            <p className="text-gray-600">How would you like us to reach you?</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-900 font-medium mb-2">Your Name</label>
              <input
                type="text"
                value={userData.name || ''}
                readOnly
                className="w-full px-4 py-3 bg-gray-100 border border-sky-200/50 rounded-lg text-gray-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-gray-900 font-medium mb-2">
                Contact Platform <span className="text-blue-500">*</span>
              </label>
              <div className="space-y-3">
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="contactType"
                      value="discord"
                      checked={contactType === 'discord'}
                      onChange={(e) => setContactType(e.target.value)}
                      className="mr-2 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-900">Discord</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="contactType"
                      value="telegram"
                      checked={contactType === 'telegram'}
                      onChange={(e) => setContactType(e.target.value)}
                      className="mr-2 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-900">Telegram</span>
                  </label>
                </div>
                
                <div>
                  <label className="block text-gray-900 font-medium mb-2">
                    {contactType === 'discord' ? 'Discord Username' : 'Telegram Handle'} <span className="text-blue-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={contactUsername}
                    onChange={(e) => setContactUsername(e.target.value)}
                    placeholder={contactType === 'discord' ? '@username' : '@username or +1234567890'}
                    className="w-full px-4 py-3 bg-white border border-sky-200/50 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <p className="text-gray-500 text-sm mt-1">
                    {contactType === 'discord' 
                      ? 'Please provide your Discord username (e.g., @username)' 
                      : 'Please provide your Telegram username or phone number'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-sky-50/50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
                             <MessageCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-600">
                <p className="font-medium mb-1">Why Discord or Telegram?</p>
                <p>We use these platforms for our community and to deliver your tools and materials quickly and securely.</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center justify-center w-full shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!contactUsername.trim()}
          >
            <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
            Submit & Complete Setup
          </button>
        </form>
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-center pt-4">
        <button
          onClick={prevStep}
          className="group bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-white hover:border-sky-300/70 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
      </div>
      </div>
    </div>
  )
} 