'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, BookOpen, GraduationCap, Clock, Star, ExternalLink, ShoppingCart } from 'lucide-react'

interface ResourcesPageProps {
  userData: any
  updateUserData: (data: any) => void
  nextStep: () => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function ResourcesPage({ userData, updateUserData, nextStep, prevStep, setCurrentStep }: ResourcesPageProps) {
  const [selectedResources, setSelectedResources] = useState<string[]>(userData.selectedResources || [])
  
  const resources = [
    {
      id: 'book',
      name: 'How to Brand Yourself Online',
      type: 'Book',
      description: 'Comprehensive guide to building your personal brand from scratch',
      price: 29,
      icon: BookOpen,
      features: [
        'Step-by-step branding process',
        'Social media strategies',
        'Content creation tips',
        'Monetization techniques',
        'Case studies and examples',
        'Digital download'
      ],
      available: true,
      rating: 4.8,
      reviews: 127
    },
    {
      id: 'course-basic',
      name: 'Brand Building Fundamentals',
      type: 'Course',
      description: 'Learn the basics of personal branding and online presence',
      price: 99,
      icon: GraduationCap,
      features: [
        '6 video modules',
        'Interactive exercises',
        'Community access',
        'Lifetime access',
        'Certificate of completion'
      ],
      available: false,
      comingSoon: 'Q1 2025'
    },
    {
      id: 'course-advanced',
      name: 'Advanced Growth Strategies',
      type: 'Course',
      description: 'Master advanced techniques for scaling your personal brand',
      price: 199,
      icon: GraduationCap,
      features: [
        '12 video modules',
        '1-on-1 consultation',
        'Advanced analytics',
        'Growth hacking techniques',
        'Exclusive templates'
      ],
      available: false,
      comingSoon: 'Q2 2025'
    },
    {
      id: 'templates',
      name: 'Premium Template Pack',
      type: 'Templates',
      description: 'Professional templates for all your branding needs',
      price: 49,
      icon: BookOpen,
      features: [
        '50+ customizable templates',
        'Social media graphics',
        'Email templates',
        'Website layouts',
        'Brand guidelines'
      ],
      available: false,
      comingSoon: 'Q1 2025'
    }
  ]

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
            <span className="text-2xl">📚</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
              Resources
            </span>
          </h2>
        </div>
        <p className="text-gray-600 text-lg">Boost your skills with our educational resources</p>
      </motion.div>

      {/* Featured Book */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-8">
                     <div className="w-48 h-64 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-xl">
            <BookOpen className="w-16 h-16 text-white" />
          </div>
          
          <div className="flex-1 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">AVAILABLE NOW</span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-gray-700 text-sm">4.8</span>
                <span className="text-gray-500 text-sm">(127 reviews)</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900">How to Brand Yourself Online</h3>
            <p className="text-gray-600 leading-relaxed">
              Comprehensive guide to building your personal brand from scratch. Learn proven strategies, 
              practical tips, and real-world examples to create a powerful online presence that drives results.
            </p>
            
            <div className="grid md:grid-cols-2 gap-2">
              {resources[0].features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                                     <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-600 text-sm">{feature}</span>
                </div>
              ))}
            </div>
            
                         <div className="flex items-center justify-between pt-4">
               <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${resources[0].price}</div>
               <button 
                 onClick={() => {
                   if (selectedResources.includes('book')) {
                     setSelectedResources(prev => prev.filter(id => id !== 'book'))
                   } else {
                     setSelectedResources(prev => [...prev, 'book'])
                   }
                 }}
                 className={`group text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center shadow-lg ${
                   selectedResources.includes('book')
                     ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 hover:shadow-green-500/25'
                     : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 hover:shadow-blue-500/25'
                 }`}
               >
                 {selectedResources.includes('book') ? (
                   <>
                     <ShoppingCart className="w-5 h-5 mr-2" />
                     Remove from Cart
                   </>
                 ) : (
                   <>
                     <ShoppingCart className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                     Add to Cart
                   </>
                 )}
               </button>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Coming Soon Resources */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-6"
      >
        <h3 className="text-2xl font-bold text-gray-900 text-center">Coming Soon</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.slice(1).map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="card relative"
            >
              <div className="absolute top-4 right-4">
                <div className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{resource.comingSoon}</span>
                </div>
              </div>
              
              <div className="text-center space-y-4">
                                 <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mx-auto">
                  <resource.icon className="w-8 h-8 text-white" />
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{resource.name}</h4>
                  <p className="text-gray-600 text-sm mt-2">{resource.description}</p>
                </div>
                
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">${resource.price}</div>
                
                <div className="space-y-2">
                  {resource.features.slice(0, 3).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2 text-left">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                  {resource.features.length > 3 && (
                    <div className="text-gray-500 text-sm">+{resource.features.length - 3} more features</div>
                  )}
                </div>
                
                <button className="group bg-gradient-to-r from-white/10 to-white/5 border border-white/20 text-white px-6 py-3 rounded-xl font-medium opacity-50 cursor-not-allowed w-full shadow-lg">
                  Coming Soon
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Cart Summary */}
      {selectedResources.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
                         <ShoppingCart className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Your Cart</h3>
          </div>
          <div className="space-y-3">
            {selectedResources.map(resourceId => {
              const resource = resources.find(r => r.id === resourceId)
              return resource ? (
                <div key={resourceId} className="flex justify-between items-center">
                  <span className="text-gray-700">{resource.name}</span>
                  <span className="text-gray-900 font-medium">${resource.price}</span>
                </div>
              ) : null
            })}
            <div className="border-t border-sky-200/50 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-900 font-semibold">Total:</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  ${selectedResources.reduce((total, resourceId) => {
                    const resource = resources.find(r => r.id === resourceId)
                    return total + (resource?.price || 0)
                  }, 0)}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Newsletter Signup */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="card text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
            <span className="text-2xl">📧</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Stay Updated</h3>
        </div>
        <p className="text-gray-600 mb-6">
          Get notified when new courses and resources become available
        </p>
        <div className="flex max-w-md mx-auto space-x-3">
          <input
            type="email"
            placeholder="Enter your email"
                         className="flex-1 px-4 py-3 bg-white border border-sky-200/50 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
                     <button className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25">
            Subscribe
          </button>
        </div>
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
          onClick={() => {
            updateUserData({ selectedResources })
            nextStep()
          }}
                      className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25"
        >
          Complete Setup
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      </div>
    </div>
  )
} 