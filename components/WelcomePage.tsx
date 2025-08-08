'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Users, Target, Calendar, Globe, Heart, ArrowDown, Crown, Zap, Star, TrendingUp } from 'lucide-react'

interface WelcomePageProps {
  nextStep: () => void
  currentStep: number
  totalSteps: number
}

export default function WelcomePage({ nextStep }: WelcomePageProps) {
  const features = [
    {
      icon: Crown,
      title: "Professional Branding",
      description: "Transform your presence into a cohesive, professional brand that stands out"
    },
    {
      icon: Zap,
      title: "Instant Growth",
      description: "Access proven strategies and tools to accelerate your audience growth"
    },
    {
      icon: Star,
      title: "Premium Tools",
      description: "Get access to industry-leading tools and templates designed for success"
    },
    {
      icon: TrendingUp,
      title: "Proven Results",
      description: "Join 500+ models who've already transformed their online presence"
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Sky Blue Background Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Sky Blue Gradients - Much More Visible */}
        <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-br from-sky-200/50 via-blue-100/40 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-2/3 bg-gradient-to-tl from-cyan-200/50 via-sky-100/40 to-transparent"></div>
        
        {/* Additional Sky Blue Areas */}
        <div className="absolute top-1/3 left-0 w-1/2 h-1/2 bg-gradient-to-r from-sky-100/30 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 w-1/2 h-1/2 bg-gradient-to-l from-cyan-100/30 to-transparent"></div>
      </div>
                                                       

                           {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
                         <div className="flex items-center justify-center space-x-4 mb-8">
               <motion.div
                 initial={{ scale: 0, rotate: -180 }}
                 animate={{ scale: 1, rotate: 0 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="w-20 h-20 bg-gradient-to-br from-blue-500 via-cyan-500 to-sky-500 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-sm border border-white/20"
               >
                 <Sparkles className="w-10 h-10 text-white" />
               </motion.div>
              <h1 className="text-5xl md:text-7xl font-light text-gray-900 tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
                  Sole Syndicate
                </span>
              </h1>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-light text-gray-800 max-w-3xl mx-auto leading-relaxed mb-8">
              Transform your presence into a <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-medium">powerful personal brand</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Professional branding, growth tools, and community support for aspiring models
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
                         <button
               onClick={nextStep}
               className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-10 py-5 rounded-full font-medium text-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center mx-auto shadow-2xl hover:shadow-blue-500/25 backdrop-blur-sm border border-white/20"
             >
              Start Building Your Brand
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
                             className="text-gray-400"
            >
              <ArrowDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </section>

                           {/* Who We Are Section */}
        <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Who is Sole Syndicate?
              </span>
            </h3>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              We're a team that helps aspiring models turn their presence into a personal brand — starting from the ground up.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
                                                                                                                                                                                                                                                                                                                                                                       <div className="h-48 p-8 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-300/70 flex flex-col justify-center shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h4 className="text-2xl font-medium text-gray-900 flex items-center mb-4">
                      <Target className="w-6 h-6 mr-3 text-blue-600" />
                      What Do We Do?
                    </h4>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      We help you build a professional online presence that reflects your style, values, and career goals.
                    </p>
                  </div>
              
                                                                                                                                                                                                                                                                                                                                                                       <div className="h-48 p-8 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-300/70 flex flex-col justify-center shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h4 className="text-2xl font-medium text-gray-900 flex items-center mb-4">
                      <Calendar className="w-6 h-6 mr-3 text-cyan-600" />
                      When Did We Start?
                    </h4>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      We launched July 6, 2025 — but our team brings over 5 years of experience in digital marketing, branding, and sales.
                    </p>
                  </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
                                                                                                                                                                                                                                                                                                                                                                       <div className="h-48 p-8 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-300/70 flex flex-col justify-center shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h4 className="text-2xl font-medium text-gray-900 flex items-center mb-4">
                      <Globe className="w-6 h-6 mr-3 text-sky-600" />
                      Where Do You Get Exposure?
                    </h4>
                                     <p className="text-gray-700 text-lg leading-relaxed">
                       We connect you with growth communities via Discord, targeted ads, and promotional channels.
                     </p>
                  </div>
              
                                                                                                                                                                                                                                                                                                                                                                       <div className="h-48 p-8 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-300/70 flex flex-col justify-center shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h4 className="text-2xl font-medium text-gray-900 flex items-center mb-4">
                      <Heart className="w-6 h-6 mr-3 text-blue-600" />
                      Why Do We Do This?
                    </h4>
                                     <p className="text-gray-700 text-lg leading-relaxed">
                       We believe in transparency, community, and genuine support. We ensure you're set up for success.
                     </p>
                  </div>
            </motion.div>
          </div>
        </div>
      </section>

             {/* Features Section */}
       <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Everything you need to succeed
              </span>
            </h3>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              From branding tools to growth strategies, we provide the complete package for your success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                                                                                                                                                                                                                                                                               className="group p-8 rounded-2xl bg-white/95 backdrop-blur-2xl border border-sky-300/70 hover:border-sky-400/80 hover:shadow-2xl transition-all duration-300 shadow-xl"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium text-gray-900 mb-3">{feature.title}</h4>
                    <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

                           {/* Stats Section */}
        <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Trusted by hundreds of models
              </span>
            </h3>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Join a community of successful creators who've transformed their online presence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { number: "500+", label: "Models Helped", color: "from-green-400 to-emerald-500" },
              { number: "5+", label: "Years Experience", color: "from-blue-400 to-cyan-500" },
              { number: "24/7", label: "Support", color: "from-sky-400 to-blue-500" },
              { number: "100%", label: "Success Rate", color: "from-cyan-400 to-sky-500" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className={`text-4xl md:text-5xl font-light bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.number}
                </div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

             {/* Final CTA Section */}
       <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Ready to transform your presence?
              </span>
            </h3>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
              Start your journey to building a powerful personal brand in just a few minutes
            </p>
            
                         <button
               onClick={nextStep}
               className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-12 py-6 rounded-full font-medium text-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center mx-auto shadow-2xl hover:shadow-blue-500/25 backdrop-blur-sm border border-white/20"
             >
              Get Started Now
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex flex-wrap justify-center items-center gap-12 text-gray-500 text-base pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
                <span>No experience required</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
                <span>Start in 5 minutes</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
                <span>Results guaranteed</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 