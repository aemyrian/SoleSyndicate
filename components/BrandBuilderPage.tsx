'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, Upload, Sparkles, Palette, User, Camera, Settings } from 'lucide-react'

interface BrandBuilderPageProps {
  userData: any
  updateUserData: (data: any) => void
  nextStep: () => void
  prevStep: () => void
  currentStep: number
  totalSteps: number
  setCurrentStep: (step: number) => void
}

export default function BrandBuilderPage({ userData, updateUserData, nextStep, prevStep, setCurrentStep }: BrandBuilderPageProps) {
  const [currentSection, setCurrentSection] = useState(0)
  const [name, setName] = useState(userData.name || '')
  const [aesthetic, setAesthetic] = useState(userData.aesthetic || '')
  const [selectedServices, setSelectedServices] = useState(userData.services || [])
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const aesthetics = [
    // Nature-Inspired / Soft Aesthetics
    { id: 'cottagecore', name: 'Cottagecore', emoji: '🏡', description: 'Vintage farm life, florals, picnics, homemade vibes' },
    { id: 'fairycore', name: 'Fairycore', emoji: '🧚', description: 'Ethereal, woodland creatures, light sparkles, mushrooms' },
    { id: 'honeycore', name: 'Honeycore', emoji: '🍯', description: 'Golden tones, bees, honey, soft countryside' },
    { id: 'garden-witch', name: 'Garden Witch', emoji: '🌿', description: 'Herbs, moss, ritual tools, soft mysticism' },
    { id: 'naturecore', name: 'Naturecore', emoji: '🌲', description: 'Forests, hiking, earthy tones, outdoor serenity' },
    
    // Romantic & Dark Aesthetics
    { id: 'romantic-goth', name: 'Romantic Goth', emoji: '🖤', description: 'Lace, candles, vintage romance, velvets, moody colors' },
    { id: 'dark-academia', name: 'Dark Academia', emoji: '📚', description: 'Books, tweed, rainy windows, antique libraries' },
    { id: 'vampirecore', name: 'Vampirecore', emoji: '🦇', description: 'Gothic elegance, blood reds, corsets, luxury darkness' },
    { id: 'witchcore', name: 'Witchcore', emoji: '🔮', description: 'Spellbooks, potions, shadows, occult symbolism' },
    { id: 'gothcore', name: 'Gothcore', emoji: '⚔️', description: 'Industrial boots, black layers, leather, intense edge' },
    
    // Tropical & Coastal Aesthetics
    { id: 'hawaiicore', name: 'Hawaiicore', emoji: '🌺', description: 'Palm trees, beach sunsets, leis, surf culture' },
    { id: 'cabincore', name: 'Cabincore', emoji: '🏠', description: 'Lakeside cabins, flannel, snow, hot cocoa by fire' },
    { id: 'coastal-grandmother', name: 'Coastal Grandmother', emoji: '🌊', description: 'Breezy linens, beach walks, calm neutral colors' },
    { id: 'mermaidcore', name: 'Mermaidcore', emoji: '🧜', description: 'Sea shells, iridescent shimmer, ocean themes' },
    { id: 'islandcore', name: 'Islandcore', emoji: '🏝️', description: 'Hammocks, island fruit, woven textures, ocean blues' },
    
    // Fantasy & Escapism Aesthetics
    { id: 'princesscore', name: 'Princesscore', emoji: '👑', description: 'Tiaras, ballgowns, fairy tales, soft pastel elegance' },
    { id: 'royalcore', name: 'Royalcore', emoji: '🏰', description: 'Castles, crests, regal attire, historical drama' },
    { id: 'steampunk', name: 'Steampunk', emoji: '⚙️', description: 'Gears, goggles, Victorian sci-fi' },
    { id: 'cyberpunk', name: 'Cyberpunk', emoji: '🤖', description: 'Neon lights, futuristic urban chaos' },
    { id: 'dreamcore', name: 'Dreamcore', emoji: '💭', description: 'Nostalgic surreality, liminal spaces, unsettling calm' },
    
    // Education, Culture & Era-Based Aesthetics
    { id: 'light-academia', name: 'Light Academia', emoji: '☕', description: 'Bookish, coffee shops, neutral tones, romanticized study life' },
    { id: 'vintage', name: 'Vintage', emoji: '📷', description: '50s–90s fashion, old cameras, records' },
    { id: 'y2k', name: 'Y2K', emoji: '📱', description: 'Early 2000s tech & fashion: flip phones, glitter, Bratz aesthetic' },
    { id: 'grunge', name: 'Grunge', emoji: '🎸', description: 'Band tees, flannel, heavy boots, underground edge' },
    { id: 'boho', name: 'Boho', emoji: '🌍', description: 'Flowy fabrics, earthy jewelry, global patterns' },
    
    // Vibrant & Mood-Based Aesthetics
    { id: 'barbiecore', name: 'Barbiecore', emoji: '💖', description: 'Hot pink, glam, bold femininity' },
    { id: 'pastel-goth', name: 'Pastel Goth', emoji: '🦄', description: 'Creepy cute blend of soft colors and edgy accessories' },
    { id: 'kidcore', name: 'Kidcore', emoji: '🌈', description: 'Rainbow colors, stickers, 90s toys, childhood nostalgia' },
    { id: 'baddie', name: 'Baddie', emoji: '💋', description: 'Instagram glam, lashes, tight fits, luxury lifestyle' },
    { id: 'clean-girl', name: 'Clean Girl', emoji: '✨', description: 'Sleek ponytail, gold hoops, minimal makeup, neutral tones' }
  ]

  const services = [
    'Photos/videos',
    'Footplay',
    'Findom',
    'Femdom',
    'Foodplay',
    'Meetups',
    'Nasty requests',
    'Custom requests'
  ]

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      
      setProfileImage(file)
      
      // Create preview URL
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const sections = [
    {
      id: 0,
      title: 'Choose Your Aesthetic',
      icon: Palette,
      component: (
        <div className="space-y-4">
          <p className="text-gray-600 text-center mb-6">Choose from 30+ popular aesthetic styles that best represent your brand personality</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
            {aesthetics.map((style) => (
              <motion.button
                key={style.id}
                onClick={() => setAesthetic(style.id)}
                className={`card text-center p-4 transition-all duration-300 ${
                  aesthetic === style.id
                    ? 'ring-2 ring-blue-500 bg-blue-100/50'
                    : 'hover:bg-sky-50/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-3xl mb-2">{style.emoji}</div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">{style.name}</h3>
                <p className="text-gray-600 text-xs">{style.description}</p>
              </motion.button>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: 'Choose Your Name',
      icon: User,
      component: (
        <div className="space-y-4">
          <p className="text-gray-600 text-center mb-6">Enter your brand name or let us choose one for you</p>
          <div className="max-w-md mx-auto space-y-3">
            <div className="space-y-2">
              <label className="block text-gray-900 font-medium">Your Brand Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full px-4 py-3 bg-white border border-sky-200/50 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="text-center">
              <span className="text-gray-500">or</span>
            </div>
            <button
              onClick={() => {
                setName('Choose a name for me')
              }}
              className="group w-full bg-gradient-to-r from-blue-100/50 to-cyan-100/50 border border-blue-200/50 text-gray-900 px-6 py-4 rounded-xl font-medium hover:from-blue-200/70 hover:to-cyan-200/70 hover:border-blue-300/70 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-blue-500/25"
            >
              <Sparkles className="w-5 h-5 mr-3 text-blue-400 group-hover:rotate-12 transition-transform duration-300" />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-medium">
                Choose a name for me
              </span>
            </button>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'Upload Profile Picture',
      icon: Camera,
      component: (
        <div className="space-y-6">
          <p className="text-gray-600 text-center mb-8">Upload an image that represents your brand</p>
          <div className="max-w-md mx-auto">
            {imagePreview ? (
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Profile preview" 
                    className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-blue-500/30 shadow-lg"
                  />
                  <button
                    onClick={() => {
                      setProfileImage(null)
                      setImagePreview(null)
                    }}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                  >
                    ×
                  </button>
                </div>
                <p className="text-green-400 text-center text-sm">✓ Image uploaded successfully!</p>
              </div>
            ) : (
              <div className="card text-center p-8 border-2 border-dashed border-sky-200/50 hover:border-blue-500 transition-colors">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">Drag and drop your image here, or click to browse</p>
                <label className="btn-outline cursor-pointer inline-flex items-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  Choose File
                </label>
                <p className="text-gray-500 text-sm mt-2">PNG, JPG up to 5MB</p>
              </div>
            )}
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'Choose Your Services',
      icon: Settings,
      component: (
        <div className="space-y-6">
          <p className="text-gray-600 text-center mb-8">Select the services you offer</p>
          <div className="grid md:grid-cols-2 gap-4">
            {services.map((service) => (
              <motion.button
                key={service}
                onClick={() => {
                  setSelectedServices((prev: string[]) =>
                    prev.includes(service)
                      ? prev.filter(s => s !== service)
                      : [...prev, service]
                  )
                }}
                className={`card text-left p-4 transition-all duration-300 ${
                  selectedServices.includes(service)
                    ? 'ring-2 ring-blue-500 bg-blue-100/50'
                    : 'hover:bg-sky-50/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-medium">{service}</span>
                  {selectedServices.includes(service) && (
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )
    }
  ]

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1)
    } else {
      // Convert profile image to base64 for storage
      let profileImageData = null
      if (profileImage) {
        const reader = new FileReader()
        reader.onload = (e) => {
          profileImageData = e.target?.result as string
          updateUserData({
            name,
            aesthetic,
            services: selectedServices,
            profileImage: profileImageData
          })
          nextStep()
        }
        reader.readAsDataURL(profileImage)
      } else {
        updateUserData({
          name,
          aesthetic,
          services: selectedServices,
          profileImage: null
        })
        nextStep()
      }
    }
  }

  const handlePrev = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1)
    } else {
      prevStep()
    }
  }

  const CurrentSection = sections[currentSection]

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Sky Blue Background Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-br from-sky-200/50 via-blue-100/40 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-2/3 bg-gradient-to-tl from-cyan-200/50 via-sky-100/40 to-transparent"></div>
        <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-gradient-to-r from-sky-100/30 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-gradient-to-l from-cyan-100/30 to-transparent"></div>
      </div>
      
      <div className="relative space-y-6 px-6 py-8 max-w-5xl mx-auto">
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
              <Sparkles className="w-7 h-7 text-white" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
                Build Your Brand
              </span>
            </h2>
          </div>
          
          {/* Progress Steps */}
          <div className="flex justify-center space-x-2">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index <= currentSection
                    ? 'bg-blue-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Current Section */}
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-4">
            <CurrentSection.icon className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">{CurrentSection.title}</h3>
          </div>
          {CurrentSection.component}
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={handlePrev}
            className="group bg-white/80 backdrop-blur-lg border border-sky-200/50 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-white hover:border-sky-300/70 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            {currentSection === 0 ? 'Back' : 'Previous'}
          </button>
          
          <button
            onClick={handleNext}
            className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              (currentSection === 0 && !aesthetic) ||
              (currentSection === 1 && !name) ||
              (currentSection === 3 && selectedServices.length === 0)
            }
          >
            {currentSection === sections.length - 1 ? 'Get the Tools You Need' : 'Next'}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  )
} 