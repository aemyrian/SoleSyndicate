'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, CreditCard, Image, FileText, Package, ShoppingCart } from 'lucide-react'

interface ServicesPageProps {
  userData: any
  updateUserData: (data: any) => void
  nextStep: () => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function ServicesPage({ userData, updateUserData, nextStep, prevStep, setCurrentStep }: ServicesPageProps) {
  const [selectedServices, setSelectedServices] = useState<{[key: string]: number}>({})
  const [serviceType, setServiceType] = useState<'ads' | 'combos'>('ads')

  const adPackages = [
    { id: '3-ads', name: '3 Picture Ads', price: 5, count: 3, type: 'picture' },
    { id: '5-ads', name: '5 Picture Ads', price: 10, count: 5, type: 'picture' },
    { id: '7-ads', name: '7 Picture Ads', price: 15, count: 7, type: 'picture' },
    { id: '9-ads', name: '9 Picture Ads', price: 20, count: 9, type: 'picture' },
    { id: '11-ads', name: '11 Picture Ads', price: 25, count: 11, type: 'picture' },
    { id: '13-ads', name: '13 Picture Ads', price: 30, count: 13, type: 'picture' },
    { id: '15-ads', name: '15 Picture Ads', price: 35, count: 15, type: 'picture' },
  ]

  const comboPackages = [
    {
      id: 'picture-desc-bundle',
      name: 'Picture + Description Bundle',
      price: 25,
      description: '5 picture ads + 5 written descriptions',
      features: ['Professional ad designs', 'Compelling copy', 'Brand-consistent messaging', 'Ready to post']
    },
    {
      id: 'written-ads-only',
      name: 'Written Ads Only',
      price: 15,
      description: '10 written ad descriptions',
      features: ['Engaging copy', 'Multiple variations', 'Call-to-action focused', 'Platform optimized']
    },
    {
      id: 'premium-bundle',
      name: 'Premium Growth Bundle',
      price: 50,
      description: 'Complete ad package with strategy',
      features: ['15 picture ads', '15 written descriptions', 'Growth strategy consultation', 'Performance tracking']
    }
  ]

  const addToCart = (serviceId: string, quantity: number = 1) => {
    setSelectedServices(prev => ({
      ...prev,
      [serviceId]: (prev[serviceId] || 0) + quantity
    }))
  }

  const removeFromCart = (serviceId: string) => {
    setSelectedServices(prev => {
      const newCart = { ...prev }
      delete newCart[serviceId]
      return newCart
    })
  }

  const updateQuantity = (serviceId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(serviceId)
    } else {
      setSelectedServices(prev => ({
        ...prev,
        [serviceId]: quantity
      }))
    }
  }

  const getTotalPrice = () => {
    let total = 0
    Object.entries(selectedServices).forEach(([serviceId, quantity]) => {
      const adService = adPackages.find(s => s.id === serviceId)
      const comboService = comboPackages.find(s => s.id === serviceId)
      const service = adService || comboService
      if (service) {
        total += service.price * quantity
      }
    })
    return total
  }

  const handleNext = () => {
    updateUserData({ selectedServices })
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
            <span className="text-2xl">💳</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
              One-Time Services
            </span>
          </h2>
        </div>
        <p className="text-gray-600 text-lg">Ad packages for growing your audience</p>
      </motion.div>

      {/* Service Type Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center space-x-4"
      >
        <button
          onClick={() => setServiceType('ads')}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
            serviceType === 'ads'
              ? 'bg-blue-500 text-white'
              : 'bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 hover:bg-white hover:border-sky-300/70'
          }`}
        >
          <Image className="w-5 h-5 inline mr-2" />
          Ad Packages
        </button>
        <button
          onClick={() => setServiceType('combos')}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
            serviceType === 'combos'
              ? 'bg-blue-500 text-white'
              : 'bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 hover:bg-white hover:border-sky-300/70'
          }`}
        >
          <Package className="w-5 h-5 inline mr-2" />
          Combo Packages
        </button>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        key={serviceType}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {serviceType === 'ads' ? (
          adPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="card text-center space-y-4"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto">
                <Image className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{pkg.name}</h3>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mt-2">${pkg.price}</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-gray-600">Quantity:</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(pkg.id, (selectedServices[pkg.id] || 0) - 1)}
                      className="w-8 h-8 bg-sky-100/50 rounded-full flex items-center justify-center hover:bg-sky-200/70 transition-colors text-gray-700"
                    >
                      -
                    </button>
                    <span className="text-gray-900 font-medium w-8 text-center">
                      {selectedServices[pkg.id] || 0}
                    </span>
                    <button
                      onClick={() => addToCart(pkg.id)}
                      className="w-8 h-8 bg-sky-100/50 rounded-full flex items-center justify-center hover:bg-sky-200/70 transition-colors text-gray-700"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => addToCart(pkg.id)}
                  className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center justify-center w-full shadow-lg hover:shadow-blue-500/25"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          comboPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="card text-center space-y-4"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mx-auto">
                <Package className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{pkg.name}</h3>
                <p className="text-gray-600 text-sm mt-2">{pkg.description}</p>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mt-3">${pkg.price}</div>
              </div>

              <div className="space-y-3">
                <div className="space-y-2">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-left">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-gray-600">Quantity:</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(pkg.id, (selectedServices[pkg.id] || 0) - 1)}
                      className="w-8 h-8 bg-sky-100/50 rounded-full flex items-center justify-center hover:bg-sky-200/70 transition-colors text-gray-700"
                    >
                      -
                    </button>
                    <span className="text-gray-900 font-medium w-8 text-center">
                      {selectedServices[pkg.id] || 0}
                    </span>
                    <button
                      onClick={() => addToCart(pkg.id)}
                      className="w-8 h-8 bg-sky-100/50 rounded-full flex items-center justify-center hover:bg-sky-200/70 transition-colors text-gray-700"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => addToCart(pkg.id)}
                  className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center justify-center w-full shadow-lg hover:shadow-blue-500/25"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Cart Summary */}
      {Object.keys(selectedServices).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-900">Cart Summary</h3>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${getTotalPrice()}</div>
            </div>
          </div>
          
          <div className="space-y-2">
            {Object.entries(selectedServices).map(([serviceId, quantity]) => {
              const adService = adPackages.find(s => s.id === serviceId)
              const comboService = comboPackages.find(s => s.id === serviceId)
              const service = adService || comboService
              return (
                <div key={serviceId} className="flex justify-between items-center">
                  <span className="text-gray-700">{service?.name} (x{quantity})</span>
                  <span className="text-gray-900 font-medium">${(service?.price || 0) * quantity}</span>
                </div>
              )
            })}
          </div>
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
                      className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25"
        >
          Boost Your Skills
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      </div>
    </div>
  )
} 