import { NextResponse } from 'next/server'

function isAuthenticated(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  return !!authHeader
}

export async function GET(request: Request) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  // In production: Fetch repair tickets from database
  const tickets = [
    {
      id: 'TKT-1',
      deviceMake: 'Apple',
      deviceModel: 'iPhone 15 Pro',
      status: 'pending',
      customerName: 'John Doe',
      createdAt: new Date().toISOString(),
    },
  ]

  return NextResponse.json({ tickets })
}

