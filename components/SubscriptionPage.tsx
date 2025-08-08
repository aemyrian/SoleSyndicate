'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, Crown, Star, Zap, Diamond, Check, ExternalLink } from 'lucide-react'

interface SubscriptionPageProps {
  userData: any
  updateUserData: (data: any) => void
  nextStep: () => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function SubscriptionPage({ userData, updateUserData, nextStep, prevStep, setCurrentStep }: SubscriptionPageProps) {
  const [selectedTier, setSelectedTier] = useState(userData.subscriptionTier || '')

  const tiers = [
    {
      id: 'verified',
      name: 'Verified Model',
      price: 2,
      period: 'week',
      description: 'Great for beginners',
      icon: Crown,
      color: 'from-green-500 to-emerald-600',
      features: [
        'Pre-made branding tools',
        '3 weekly promo templates',
        'You manage your own DMs',
        'Basic support',
        'Community access'
      ],
      popular: false
    },
    {
      id: 'gold',
      name: 'Gold Tier',
      price: 3,
      period: 'week',
      description: 'Includes support & filtering',
      icon: Star,
              color: 'from-yellow-500 to-amber-600',
      features: [
        '5 custom promo designs weekly',
        'Optional DM filtering',
        'Premium visual upgrades',
        'Priority support',
        'Advanced analytics',
        'Custom branding elements'
      ],
      popular: true
    },
    {
      id: 'platinum',
      name: 'Platinum Tier',
      price: 4,
      period: 'week',
      description: 'Ideal for busy professionals',
      icon: Zap,
              color: 'from-blue-500 to-cyan-600',
      features: [
        'Daily ad designs',
        'Priority placements',
        'Optional management support',
        'VIP community access',
        'Personal brand consultant',
        'Exclusive templates',
        'Advanced growth strategies'
      ],
      popular: false
    },
    {
      id: 'diamond',
      name: 'Diamond Tier',
      price: 5,
      period: 'week',
      description: 'Full-service management',
      icon: Diamond,
      color: 'from-blue-500 to-cyan-600',
      features: [
        'All content and DMs managed for you',
        'Premium branding',
        'Daily exposure',
        'Hands-off success system',
        'Dedicated account manager',
        'Custom growth campaigns',
        'Exclusive networking opportunities',
        'Priority everything'
      ],
      popular: false
    }
  ]

  const handleNext = () => {
    updateUserData({ subscriptionTier: selectedTier })
    nextStep()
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
            <span className="text-2xl">📈</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
              Choose Your Tier
            </span>
          </h2>
        </div>
        <p className="text-gray-600 text-lg">Choose your weekly plan to accelerate your growth</p>
      </motion.div>

      {/* Tiers Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className={`card relative cursor-pointer transition-all duration-300 ${
              selectedTier === tier.id
                ? 'ring-2 ring-blue-500 bg-blue-100/50 scale-105'
                : 'hover:bg-sky-50/50 hover:scale-102'
            }`}
            onClick={() => setSelectedTier(tier.id)}
          >
            

            <div className="text-center space-y-4">
              <div className={`w-16 h-16 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center mx-auto`}>
                <tier.icon className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                <p className="text-gray-600 text-sm">{tier.description}</p>
              </div>

              <div className="space-y-2">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${tier.price}</div>
                <div className="text-gray-500 text-sm">per {tier.period}</div>
              </div>

              <div className="space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-2 text-left">
                    <Check className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Discord Community Link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
                       <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
            <span className="text-2xl">💬</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Join Our Discord Community</h3>
        </div>
        <p className="text-gray-600 mb-6">
          Connect with other creators, share experiences, and get exclusive tips from our community
        </p>
                   <button className="group bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 flex items-center mx-auto shadow-lg hover:shadow-blue-500/25">
          <ExternalLink className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
          Join Discord Community
        </button>
      </motion.div>

      {/* Alternative Option */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="text-center"
      >
        <p className="text-gray-500 mb-4">Not ready for a subscription?</p>
                 <button 
           onClick={() => {
             updateUserData({ subscriptionTier: '' })
             nextStep()
           }}
           className="group bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-white hover:border-sky-300/70 transition-all duration-300 flex items-center mx-auto shadow-lg hover:shadow-xl"
         >
           Use One-Time Services
         </button>
      </motion.div>

      {/* Add One-Time Services Option (when subscription is selected) */}
      {selectedTier && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <p className="text-gray-500 mb-4">Want to add one-time services as well?</p>
          <button 
            onClick={() => {
              // Go to services page (step 4)
              setCurrentStep(4)
            }}
            className="group bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-white hover:border-sky-300/70 transition-all duration-300 flex items-center mx-auto shadow-lg hover:shadow-xl"
          >
            Add One-Time Services
          </button>
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4">
        <button
          onClick={prevStep}
          className="group bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-white hover:border-sky-300/70 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
        
        <button
          onClick={handleNext}
                      className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!selectedTier}
        >
          Continue to Services
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      </div>
    </div>
  )
} 