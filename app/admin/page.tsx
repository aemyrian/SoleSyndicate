'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff, Search, Filter, Trash2, User, Mail, Phone, Calendar, DollarSign, ShoppingCart, Package, BookOpen } from 'lucide-react'
import { getOrders } from '../../lib/database'

interface Order {
  id: string
  timestamp: string
  contactType: string
  contactUsername: string
  name: string
  aesthetic: string
  services: string[]
  selectedTools: string[]
  subscriptionTier: string
  selectedServices: { [key: string]: number }
  selectedResources: string[]
  totalAmount: number
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  profileImage?: string | null
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)



  useEffect(() => {
    // Load orders from database only
    const loadOrders = async () => {
      try {
        const dbOrders = await getOrders()
        setOrders(dbOrders)
      } catch (error) {
        console.error('Error loading orders:', error)
        // Show empty state if database fails
        setOrders([])
      }
    }
    
    loadOrders()
    
    // Refresh orders every 30 seconds to catch new orders
    const interval = setInterval(loadOrders, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this should be a secure API call
    if (password === 'soleadmin2024') {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      alert('Incorrect password')
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.contactUsername.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAestheticEmoji = (aesthetic: string) => {
    const aestheticMap: { [key: string]: string } = {
      'cottagecore': '🏡', 'fairycore': '🧚', 'honeycore': '🍯', 'garden-witch': '🌿', 'naturecore': '🌲',
      'romantic-goth': '🖤', 'dark-academia': '📚', 'vampirecore': '🦇', 'witchcore': '🔮', 'gothcore': '⚔️',
      'hawaiicore': '🌺', 'cabincore': '🏠', 'coastal-grandmother': '🌊', 'mermaidcore': '🧜', 'islandcore': '🏝️',
      'princesscore': '👑', 'royalcore': '🏰', 'steampunk': '⚙️', 'cyberpunk': '🤖', 'dreamcore': '💭',
      'light-academia': '☕', 'vintage': '📷', 'y2k': '📱', 'grunge': '🎸', 'boho': '🌍',
      'barbiecore': '💖', 'pastel-goth': '🦄', 'kidcore': '🌈', 'baddie': '💋', 'clean-girl': '✨'
    }
    return aestheticMap[aesthetic] || '✨'
  }

  const getContactDisplay = (contactType: string, contactUsername: string) => {
    const platformEmoji = contactType === 'discord' ? '🎮' : '📱'
    const platformName = contactType === 'discord' ? 'Discord' : 'Telegram'
    return `${platformEmoji} ${platformName}: ${contactUsername}`
  }

  const calculateOrderTotal = (order: Order) => {
    let total = 0
    
    // Tools total
    const tools = [
      { id: 'service-menu', price: 10 },
      { id: 'profile-card', price: 0 },
      { id: 'landing-page', price: 0 },
      { id: 'bio', price: 0 }
    ]
    
    order.selectedTools?.forEach(toolId => {
      const tool = tools.find(t => t.id === toolId)
      if (tool) total += tool.price
    })
    
    // Services total
    if (order.selectedServices) {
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
      
      Object.entries(order.selectedServices).forEach(([serviceId, quantity]) => {
        const adService = adPackages.find(s => s.id === serviceId)
        const comboService = comboPackages.find(s => s.id === serviceId)
        const service = adService || comboService
        if (service) total += service.price * quantity
      })
    }
    
    // Resources total
    const resources = [
      { id: 'book', price: 29 },
      { id: 'course-basic', price: 99 },
      { id: 'course-advanced', price: 199 },
      { id: 'templates', price: 49 }
    ]
    
    order.selectedResources?.forEach(resourceId => {
      const resource = resources.find(r => r.id === resourceId)
      if (resource) total += resource.price
    })
    
    return total
  }

  const handleDeleteOrder = async (orderId: string) => {
    if (confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/admin/orders?id=${orderId}`, {
          method: 'DELETE',
        })
        
        const result = await response.json()
        
        if (result.success) {
          const updatedOrders = orders.filter(order => order.id !== orderId)
          setOrders(updatedOrders)
          alert('Order deleted successfully')
        } else {
          console.error('Error deleting order:', result.message)
          alert('Failed to delete order: ' + result.message)
        }
      } catch (error) {
        console.error('Error deleting order:', error)
        alert('Failed to delete order. Please try again.')
      }
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, newStatus: 'pending' | 'processing' | 'completed' | 'cancelled') => {
    setIsUpdatingStatus(true)
    
    try {
      const response = await fetch(`/api/admin/orders?id=${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      })
      
      const result = await response.json()
      
              if (result.success) {
          const updatedOrders = orders.map(order => 
            order.id === orderId ? { ...order, status: newStatus } : order
          )
          
          setOrders(updatedOrders)
          
          // Update selected order if it's the one being updated
          if (selectedOrder && selectedOrder.id === orderId) {
            setSelectedOrder({ ...selectedOrder, status: newStatus })
          }
        } else {
          console.error('Error updating order status:', result.message)
          alert('Failed to update order status: ' + result.message)
        }
      } catch (error) {
        console.error('Error updating order status:', error)
        alert('Failed to update order status. Please try again.')
      }
    
    setIsUpdatingStatus(false)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-cyan-500 to-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Access</h1>
            <p className="text-gray-600">Enter password to access the dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
            >
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Sole Syndicate Admin</h1>
              <p className="text-gray-600">Order Management Dashboard</p>
            </div>
            <div className="flex space-x-2">
                             <button
                 onClick={async () => {
                   try {
                     const dbOrders = await getOrders()
                     setOrders(dbOrders)
                   } catch (error) {
                     console.error('Error refreshing orders:', error)
                   }
                 }}
                 className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors"
               >
                 Refresh Orders
               </button>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.filter(o => o.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${orders.reduce((sum, order) => sum + calculateOrderTotal(order), 0)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.filter(o => o.status !== 'cancelled').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, contact, or order ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
                         <div className="flex gap-2">
               <select
                 value={statusFilter}
                 onChange={(e) => setStatusFilter(e.target.value)}
                 className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
               >
                 <option value="all">All Status</option>
                 <option value="pending">Pending</option>
                 <option value="processing">Processing</option>
                 <option value="completed">Completed</option>
                 <option value="cancelled">Cancelled</option>
               </select>
             </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aesthetic</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Services</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.id}</div>
                    </td>
                                         <td className="px-6 py-4 whitespace-nowrap">
                       <div className="flex items-center space-x-3">
                         {order.profileImage && (
                           <img 
                             src={order.profileImage} 
                             alt="Profile" 
                             className="w-8 h-8 rounded-full object-cover border border-gray-200"
                           />
                         )}
                         <div>
                           <div className="text-sm font-medium text-gray-900">{order.name}</div>
                           <div className="text-sm text-gray-500">{getContactDisplay(order.contactType, order.contactUsername)}</div>
                         </div>
                       </div>
                     </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">{getAestheticEmoji(order.aesthetic)}</span>
                        <span className="text-sm text-gray-900 capitalize">{order.aesthetic.replace('-', ' ')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {order.services.length} services
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        ${calculateOrderTotal(order)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.timestamp).toLocaleDateString()}
                    </td>
                                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                       <button
                         onClick={() => setSelectedOrder(order)}
                         className="text-blue-600 hover:text-blue-900 mr-3"
                       >
                         View Details
                       </button>
                                               <button 
                          onClick={() => handleDeleteOrder(order.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Order ID</label>
                  <p className="text-sm text-gray-900">{selectedOrder.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Date</label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedOrder.timestamp).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Total Amount</label>
                  <p className="text-sm font-bold text-gray-900">${calculateOrderTotal(selectedOrder)}</p>
                </div>
              </div>

                             {/* Customer Info */}
               <div>
                 <h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="text-sm font-medium text-gray-500">Name</label>
                     <p className="text-sm text-gray-900">{selectedOrder.name}</p>
                   </div>
                   <div>
                     <label className="text-sm font-medium text-gray-500">Contact</label>
                     <p className="text-sm text-gray-900">{getContactDisplay(selectedOrder.contactType, selectedOrder.contactUsername)}</p>
                   </div>
                   <div>
                     <label className="text-sm font-medium text-gray-500">Aesthetic</label>
                     <div className="flex items-center">
                       <span className="text-2xl mr-2">{getAestheticEmoji(selectedOrder.aesthetic)}</span>
                       <span className="text-sm text-gray-900 capitalize">{selectedOrder.aesthetic.replace('-', ' ')}</span>
                     </div>
                   </div>
                                   {selectedOrder.profileImage && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Profile Image</label>
                    <div className="mt-2 flex items-center space-x-3">
                      <img 
                        src={selectedOrder.profileImage} 
                        alt="Profile" 
                        className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                      />
                      <button
                        onClick={() => {
                          const link = document.createElement('a')
                          link.href = selectedOrder.profileImage!
                          link.download = `profile-${selectedOrder.name}-${selectedOrder.id}.jpg`
                          document.body.appendChild(link)
                          link.click()
                          document.body.removeChild(link)
                        }}
                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                )}
                 </div>
               </div>

              {/* Services */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Selected Services</h3>
                <div className="space-y-2">
                  {selectedOrder.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-900">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              {selectedOrder.selectedTools.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Selected Tools</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedOrder.selectedTools.map((tool, index) => (
                      <div key={index} className="flex items-center p-2 bg-blue-50 rounded-lg">
                        <Package className="w-4 h-4 text-blue-600 mr-2" />
                        <span className="text-sm text-gray-900 capitalize">{tool.replace('-', ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* One-time Services */}
              {Object.keys(selectedOrder.selectedServices).length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">One-time Services</h3>
                  <div className="space-y-2">
                    {Object.entries(selectedOrder.selectedServices).map(([serviceId, quantity]) => (
                      <div key={serviceId} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <span className="text-sm text-gray-900">{serviceId} (x{quantity})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Resources */}
              {selectedOrder.selectedResources.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Selected Resources</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedOrder.selectedResources.map((resource, index) => (
                      <div key={index} className="flex items-center p-2 bg-purple-50 rounded-lg">
                        <BookOpen className="w-4 h-4 text-purple-600 mr-2" />
                        <span className="text-sm text-gray-900 capitalize">{resource.replace('-', ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Subscription */}
              {selectedOrder.subscriptionTier && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Subscription Tier</h3>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-900 capitalize">{selectedOrder.subscriptionTier.replace('-', ' ')}</span>
                  </div>
                </div>
              )}
            </div>

                         <div className="p-6 border-t border-gray-200">
               <div className="flex justify-between items-center mb-4">
                 <h4 className="text-lg font-semibold text-gray-900">Update Order Status</h4>
                 <button
                   onClick={() => setSelectedOrder(null)}
                   className="text-gray-400 hover:text-gray-600"
                 >
                   ✕
                 </button>
               </div>
               
               <div className="grid grid-cols-2 gap-3 mb-4">
                                   <button
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'pending')}
                    disabled={selectedOrder.status === 'pending' || isUpdatingStatus}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800 cursor-not-allowed'
                        : 'bg-yellow-500 text-white hover:bg-yellow-600'
                    }`}
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'processing')}
                    disabled={selectedOrder.status === 'processing' || isUpdatingStatus}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'processing'
                        ? 'bg-blue-100 text-blue-800 cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    Processing
                  </button>
                  <button
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'completed')}
                    disabled={selectedOrder.status === 'completed' || isUpdatingStatus}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'completed'
                        ? 'bg-green-100 text-green-800 cursor-not-allowed'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    Completed
                  </button>
                  <button
                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'cancelled')}
                    disabled={selectedOrder.status === 'cancelled' || isUpdatingStatus}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedOrder.status === 'cancelled'
                        ? 'bg-red-100 text-red-800 cursor-not-allowed'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                  >
                    Cancelled
                  </button>
               </div>
               
               <div className="flex justify-between items-center">
                                   <button
                    onClick={() => handleDeleteOrder(selectedOrder.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Delete Order
                  </button>
                 <button
                   onClick={() => setSelectedOrder(null)}
                   className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                 >
                   Close
                 </button>
               </div>
             </div>
          </motion.div>
        </div>
      )}
    </div>
  )
} 