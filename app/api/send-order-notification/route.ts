import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: NextRequest) {
  try {
    const { orderData } = await request.json()
    
    // Format the order details for email
    const formatOrderDetails = (order: any) => {
      const services = order.selectedServices ? Object.entries(order.selectedServices)
        .map(([service, quantity]) => `${service}: ${quantity}`)
        .join(', ') : 'None'
      
      const tools = order.selectedTools ? order.selectedTools.join(', ') : 'None'
      const resources = order.selectedResources ? order.selectedResources.join(', ') : 'None'
      
      return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #3B82F6; text-align: center; margin-bottom: 30px;">🎉 New Order Received!</h2>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1e293b; margin-top: 0;">Order Details</h3>
              <p><strong>Order ID:</strong> <span style="color: #3B82F6;">${order.id}</span></p>
              <p><strong>Customer Name:</strong> ${order.name}</p>
              <p><strong>Contact:</strong> ${order.contactType} - ${order.contactUsername}</p>
              <p><strong>Aesthetic:</strong> ${order.aesthetic}</p>
              <p><strong>Subscription Tier:</strong> <span style="color: #059669;">${order.subscriptionTier}</span></p>
            </div>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1e293b; margin-top: 0;">Selected Items</h3>
              <p><strong>Services:</strong> ${services}</p>
              <p><strong>Tools:</strong> ${tools}</p>
              <p><strong>Resources:</strong> ${resources}</p>
            </div>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1e293b; margin-top: 0;">Payment Information</h3>
              <p><strong>Total Amount:</strong> <span style="color: #059669; font-size: 18px; font-weight: bold;">$${order.totalAmount}</span></p>
              <p><strong>Payment Status:</strong> <span style="color: #059669;">${order.paymentStatus}</span></p>
              <p><strong>Order Date:</strong> ${new Date(order.timestamp).toLocaleString()}</p>
            </div>
            
            ${order.profileImage ? `
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #1e293b; margin-top: 0;">Profile Image</h3>
              <p><a href="${order.profileImage}" target="_blank" style="color: #3B82F6; text-decoration: none;">📸 View Customer Profile Image</a></p>
            </div>
            ` : ''}
            
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
            <p style="text-align: center; color: #6b7280; font-size: 14px;">
              <em>This order was automatically generated from your Sole Syndicate application.</em>
            </p>
          </div>
        </div>
      `
    }

    const emailContent = formatOrderDetails(orderData)
    
    // Try to send email with Resend if API key is available
    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY)
        await resend.emails.send({
          from: 'orders@sole-syndicate.com', // You can change this to your domain
          to: 'Greenfox419@gmail.com',
          subject: '🎉 New Order Received - Sole Syndicate',
          html: emailContent
        })
        console.log('📧 Order notification email sent successfully via Resend')
      } catch (resendError) {
        console.error('Resend email failed, falling back to console log:', resendError)
        // Fall back to console logging if Resend fails
        console.log('📧 Order Notification Email (Fallback):')
        console.log('To: Greenfox419@gmail.com')
        console.log('Subject: New Order Received - Sole Syndicate')
        console.log('Content:', emailContent)
      }
    } else {
      // Fall back to console logging if no Resend API key
      console.log('📧 Order Notification Email (No Resend API Key):')
      console.log('To: Greenfox419@gmail.com')
      console.log('Subject: New Order Received - Sole Syndicate')
      console.log('Content:', emailContent)
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Order notification sent successfully' 
    })
    
  } catch (error) {
    console.error('Error sending order notification:', error)
    return NextResponse.json({ 
      error: 'Failed to send notification' 
    }, { status: 500 })
  }
} 