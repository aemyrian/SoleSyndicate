// Cart management utilities

export interface CartData {
  name?: string
  aesthetic?: string
  services?: string[]
  selectedTools?: string[]
  subscriptionTier?: string
  selectedServices?: { [key: string]: number }
  selectedResources?: string[]
  contactType?: string
  contactUsername?: string
}

export async function saveCartToSession(cartData: CartData): Promise<boolean> {
  try {
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cartData),
    })
    
    if (!response.ok) {
      throw new Error('Failed to save cart')
    }
    
    return true
  } catch (error) {
    console.error('Error saving cart to session:', error)
    return false
  }
}

export async function loadCartFromSession(): Promise<CartData | null> {
  try {
    const response = await fetch('/api/cart')
    const result = await response.json()
    
    return result.cart || null
  } catch (error) {
    console.error('Error loading cart from session:', error)
    return null
  }
}

export async function clearCartSession(): Promise<boolean> {
  try {
    const response = await fetch('/api/cart', {
      method: 'DELETE',
    })
    
    if (!response.ok) {
      throw new Error('Failed to clear cart')
    }
    
    return true
  } catch (error) {
    console.error('Error clearing cart session:', error)
    return false
  }
}

export function calculateCartTotal(cartData: CartData): number {
  let total = 0
  
  // Subscription total
  if (cartData.subscriptionTier) {
    const subscriptionPrices = {
      verified: 2,
      gold: 3,
      platinum: 4,
      diamond: 5
    }
    total += subscriptionPrices[cartData.subscriptionTier as keyof typeof subscriptionPrices] || 0
  }
  
  // One-time services total
  if (cartData.selectedServices) {
    const servicePrices = {
      '3-ads': 5, '5-ads': 10, '7-ads': 15, '9-ads': 20,
      '11-ads': 25, '13-ads': 30, '15-ads': 35,
      'picture-desc-bundle': 25, 'written-ads-only': 15, 'premium-bundle': 50,
    }
    Object.entries(cartData.selectedServices).forEach(([serviceId, quantity]) => {
      total += (servicePrices[serviceId as keyof typeof servicePrices] || 0) * (quantity as number)
    })
  }
  
  // Tools total
  if (cartData.selectedTools) {
    const toolPrices = {
      'service-menu': 10, 'profile-card': 0, 'landing-page': 0, 'bio': 0,
    }
    cartData.selectedTools.forEach((toolId: string) => {
      total += toolPrices[toolId as keyof typeof toolPrices] || 0
    })
  }
  
  // Resources total
  if (cartData.selectedResources) {
    const resourcePrices = {
      'book': 29, 'course-basic': 99, 'course-advanced': 199, 'templates': 49,
    }
    cartData.selectedResources.forEach((resourceId: string) => {
      total += resourcePrices[resourceId as keyof typeof resourcePrices] || 0
    })
  }
  
  return total
} 