import { NextResponse } from 'next/server'

function isAuthenticated(request: Request): boolean {
  const authHeader = request.headers.get('authorization')
  return !!authHeader
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { technicianId, status, estimatedCost } = body

    // In production:
    // 1. Update repair ticket in database
    // 2. Assign to technician
    // 3. Send notification to customer
    // 4. Update status

    return NextResponse.json({
      success: true,
      ticket: {
        id: params.id,
        assignedTo: technicianId,
        status: status || 'in_progress',
        estimatedCost,
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to assign repair ticket' },
      { status: 500 }
    )
  }
}

