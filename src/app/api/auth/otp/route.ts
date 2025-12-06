import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { phone, code, action } = body

    if (action === 'request') {
      // Generate and send OTP
      // In production: Use Twilio to send SMS
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      
      // Store OTP in database with expiration
      // Send via Twilio: await twilio.messages.create({...})
      
      return NextResponse.json({
        success: true,
        message: 'OTP sent to your phone',
        // Don't send OTP in production response
      })
    }

    if (action === 'verify') {
      // Verify OTP
      // In production: Check OTP from database
      if (code === '123456') { // Mock verification
        return NextResponse.json({
          success: true,
          user: {
            id: '1',
            name: 'John Doe',
            phone,
            role: 'customer',
          },
          token: 'mock-jwt-token',
        })
      }
      
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'OTP request failed' }, { status: 500 })
  }
}

