import { NextRequest, NextResponse } from 'next/server'

// Mock schedule data - In production, this would come from database
const mockSchedule = {
  fields: ['A', 'B', 'C'],
  timeSlots: ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00'],
  bookings: [
    { field: 'A', time: '19:00', team: 'Tim Budi', contact: '081234567890' },
    { field: 'B', time: '20:00', team: 'Tim Surya', contact: '082345678901' },
    { field: 'C', time: '21:00', team: 'Full', contact: '' },
    { field: 'A', time: '22:00', team: 'Kantor ABC', contact: '083456789012' },
    { field: 'B', time: '19:00', team: 'Tim Garuda', contact: '084567890123' }
  ]
}

// Mock pricing data
const mockPricing = {
  weekday: {
    futsal: { hour1: 150000, hour2: 280000, hour3: 400000 },
    badminton: { hour1: 100000, hour2: 180000, hour3: 250000 }
  },
  weekend: {
    futsal: { hour1: 200000, hour2: 380000, hour3: 540000 },
    badminton: { hour1: 150000, hour2: 280000, hour3: 390000 }
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'schedule'

  try {
    if (type === 'schedule') {
      // Return current schedule
      return NextResponse.json({
        success: true,
        data: mockSchedule
      })
    } else if (type === 'pricing') {
      // Return pricing data
      return NextResponse.json({
        success: true,
        data: mockPricing
      })
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid type parameter' },
        { status: 400 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
