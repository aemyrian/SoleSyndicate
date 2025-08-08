'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import WelcomePage from '@/components/WelcomePage'
import BrandBuilderPage from '@/components/BrandBuilderPage'
import ToolsPage from '@/components/ToolsPage'
import SubscriptionPage from '@/components/SubscriptionPage'
import ServicesPage from '@/components/ServicesPage'
import ResourcesPage from '@/components/ResourcesPage'
import PaymentPage from '@/components/PaymentPage'
import FinalPage from '@/components/FinalPage'

function HomeContent() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(0)
  const [userData, setUserData] = useState({
    name: '',
    aesthetic: '',
    profilePicture: null,
    services: [],
    selectedTools: [],
    subscriptionTier: '',
    selectedServices: [], // For one-time services
    selectedResources: [], // For resources
    contactInfo: ''
  })

  const steps = [
    { id: 0, name: 'Welcome', component: WelcomePage },
    { id: 1, name: 'Brand Builder', component: BrandBuilderPage },
    { id: 2, name: 'Tools', component: ToolsPage },
    { id: 3, name: 'Subscription', component: SubscriptionPage },
    { id: 4, name: 'Services', component: ServicesPage },
    { id: 5, name: 'Resources', component: ResourcesPage },
    { id: 6, name: 'Contact Details', component: FinalPage },
    { id: 7, name: 'Payment', component: PaymentPage },
  ]

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      // If we're on subscription page and a subscription is selected, skip services page
      if (currentStep === 3 && userData.subscriptionTier) {
        setCurrentStep(5) // Skip to Resources page
      } else {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateUserData = (data: Partial<typeof userData>) => {
    setUserData(prev => ({ ...prev, ...data }))
  }

  // Handle step parameter from URL
  useEffect(() => {
    const stepParam = searchParams.get('step')
    if (stepParam) {
      const stepNumber = parseInt(stepParam)
      if (stepNumber >= 0 && stepNumber < steps.length) {
        setCurrentStep(stepNumber)
      }
    }
  }, [searchParams])

  const CurrentComponent = steps[currentStep].component

  return (
    <div className={`min-h-screen relative overflow-hidden ${currentStep === 0 ? '' : 'bg-white'}`}>


      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="h-1 bg-gray-200">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative z-20 min-h-screen flex items-center justify-center ${currentStep === 0 ? '' : 'pb-20'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <CurrentComponent
              userData={userData}
              updateUserData={updateUserData}
              nextStep={nextStep}
              prevStep={prevStep}
              currentStep={currentStep}
              totalSteps={steps.length}
              setCurrentStep={setCurrentStep}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Dots - Only on non-Welcome pages */}
      {currentStep > 0 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex space-x-2">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep
                    ? 'bg-blue-500 scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  )
} 