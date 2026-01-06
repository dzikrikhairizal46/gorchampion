import { NextRequest, NextResponse } from 'next/server'

// Mock bookings storage - In production, use database
let bookings: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { teamName, whatsapp, court, date, time } = body

    if (!teamName || !whatsapp || !court || !date || !time) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          required: ['teamName', 'whatsapp', 'court', 'date', 'time']
        },
        { status: 400 }
      )
    }

    // Validate court
    const validCourts = ['A', 'B', 'C']
    if (!validCourts.includes(court)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid court value',
          validCourts
        },
        { status: 400 }
      )
    }

    // Validate time format
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/
    if (!timeRegex.test(time)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid time format',
          expectedFormat: 'HH:MM'
        },
        { status: 400 }
      )
    }

    // Check for duplicate booking
    const duplicateBooking = bookings.find(
      (b) => b.court === court && b.date === date && b.time === time
    )

    if (duplicateBooking) {
      return NextResponse.json(
        {
          success: false,
          error: 'Slot already booked',
          message: 'Lapangan ini sudah dipesan untuk jam tersebut'
        },
        { status: 409 }
      )
    }

    // Create booking
    const booking = {
      id: Date.now(),
      teamName,
      whatsapp,
      court,
      date,
      time,
      equipment: body.equipment || [],
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    bookings.push(booking)

    // Generate WhatsApp message
    const equipmentList = booking.equipment.length > 0
      ? booking.equipment.join(', ')
      : 'Tidak ada'

    const whatsappMessage = `Halo Admin, saya mau booking lapangan:

*Nama Tim:* ${teamName}
*Lapangan:* ${court}
*Tanggal:* ${date}
*Jam:* ${time}
*Sewa Perlengkapan:* ${equipmentList}

Mohon infonya ya. Terima kasih.`

    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`

    return NextResponse.json({
      success: true,
      message: 'Booking berhasil!',
      data: {
        booking,
        whatsappMessage,
        whatsappUrl
      }
    })
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// Get all bookings (admin only - in production, add authentication)
export async function GET() {
  return NextResponse.json({
    success: true,
    data: bookings
  })
}
