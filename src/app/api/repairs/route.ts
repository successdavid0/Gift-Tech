import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    
    const deviceMake = formData.get('deviceMake') as string
    const deviceModel = formData.get('deviceModel') as string
    const issueDescription = formData.get('issueDescription') as string
    const preferredDate = formData.get('preferredDate') as string
    const preferredTime = formData.get('preferredTime') as string
    const customerName = formData.get('customerName') as string
    const customerPhone = formData.get('customerPhone') as string
    const customerEmail = formData.get('customerEmail') as string
    const images = formData.getAll('images') as File[]

    // Validate required fields
    if (!deviceMake || !deviceModel || !issueDescription) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In production:
    // 1. Upload images to S3/storage
    // 2. Create repair ticket in database
    // 3. Send confirmation email/SMS
    // 4. Notify admin/technicians

    const ticketId = `TKT-${Date.now()}`
    const imageUrls: string[] = [] // Would be populated after upload

    // Process image uploads (mock)
    for (const image of images) {
      // Upload to storage and get URL
      // imageUrls.push(uploadedUrl)
    }

    return NextResponse.json({
      success: true,
      ticketId,
      message: 'Repair ticket created successfully',
      status: 'pending',
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create repair ticket' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ticketId = searchParams.get('id')

  if (ticketId) {
    // Get single ticket
    // In production, fetch from database
    return NextResponse.json({
      id: ticketId,
      status: 'pending',
      deviceMake: 'Apple',
      deviceModel: 'iPhone 15 Pro',
      issueDescription: 'Screen cracked',
      createdAt: new Date().toISOString(),
    })
  }

  // Get all tickets (for admin)
  return NextResponse.json({ tickets: [] })
}

