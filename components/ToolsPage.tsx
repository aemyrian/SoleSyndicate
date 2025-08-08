'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, ShoppingCart, FileText, User, Link, PenTool, Check } from 'lucide-react'

interface ToolsPageProps {
  userData: any
  updateUserData: (data: any) => void
  nextStep: () => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function ToolsPage({ userData, updateUserData, nextStep, prevStep, setCurrentStep }: ToolsPageProps) {
  const [selectedTools, setSelectedTools] = useState(userData.selectedTools || [])

  const tools = [
    {
      id: 'service-menu',
      name: 'Service Menu',
      price: 10,
      description: 'Clear layout of your offerings for potential fans or clients',
      icon: FileText,
      features: ['Professional layout', 'Customizable pricing', 'Service descriptions', 'High-quality design']
    },
    {
      id: 'profile-card',
      name: 'Profile Card',
      price: 0,
      description: 'A visual card that represents your brand across platforms',
      icon: User,
      features: ['Brand consistency', 'Social media ready', 'Professional appearance', 'Easy sharing']
    },
    {
      id: 'landing-page',
      name: 'Landing Page',
      price: 0,
      description: 'Personalized link page to organize all your links, payment methods, and services',
      icon: Link,
      features: ['All-in-one hub', 'Payment integration', 'Link organization', 'Mobile optimized']
    },
    {
      id: 'bio',
      name: 'Pre-Written Bio',
      price: 0,
      description: 'Custom-tailored based on your aesthetic and goals',
      icon: PenTool,
      features: ['Brand-aligned copy', 'Professional tone', 'SEO optimized', 'Multiple variations']
    }
  ]

  const toggleTool = (toolId: string) => {
    setSelectedTools((prev: string[]) =>
      prev.includes(toolId)
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    )
  }

  const totalPrice = selectedTools.reduce((total: number, toolId: string) => {
    const tool = tools.find(t => t.id === toolId)
    return total + (tool?.price || 0)
  }, 0)

  const handleNext = () => {
    updateUserData({ selectedTools })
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
             <span className="text-2xl">🛠️</span>
           </motion.div>
           <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
             <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
               Tools Shopping Cart
             </span>
           </h2>
         </div>
         <p className="text-gray-600 text-lg">Select the tools you need to build your professional brand</p>
       </motion.div>

      {/* Tools Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {tools.map((tool, index) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className={`card cursor-pointer transition-all duration-300 ${
              selectedTools.includes(tool.id)
                ? 'ring-2 ring-blue-500 bg-blue-100/50'
                : 'hover:bg-sky-50/50'
            }`}
            onClick={() => toggleTool(tool.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <tool.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{tool.name}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      ${tool.price}
                    </span>
                    {tool.price === 0 && (
                      <span className="text-green-500 text-sm font-medium">FREE</span>
                    )}
                  </div>
                </div>
              </div>
              {selectedTools.includes(tool.id) && (
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            
            <p className="text-gray-600 mb-4">{tool.description}</p>
            
            <div className="space-y-2">
              {tool.features.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-600 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Cart Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Cart Summary</h3>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${totalPrice}</div>
            <div className="text-gray-500 text-sm">
              {selectedTools.length} item{selectedTools.length !== 1 ? 's' : ''} selected
            </div>
          </div>
        </div>
        
        {selectedTools.length > 0 && (
          <div className="mt-4 pt-4 border-t border-sky-200/50">
            <div className="space-y-2">
              {selectedTools.map((toolId: string) => {
                const tool = tools.find(t => t.id === toolId)
                return (
                  <div key={toolId} className="flex justify-between items-center">
                    <span className="text-gray-700">{tool?.name}</span>
                    <span className="text-gray-900 font-medium">
                      {tool?.price === 0 ? 'FREE' : `$${tool?.price}`}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </motion.div>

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
           disabled={selectedTools.length === 0}
         >
           Choose Your Tier
           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
         </button>
       </div>
      </div>
    </div>
  )
} 