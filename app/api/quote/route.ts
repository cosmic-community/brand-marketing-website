import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      full_name,
      company,
      email,
      phone,
      equipment_interest,
      rental_duration,
      project_details,
    } = body

    if (!full_name || !email || !project_details) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    await cosmic.objects.insertOne({
      type: 'quote-requests',
      title: `Quote from ${full_name}`,
      metadata: {
        full_name: full_name || '',
        company: company || '',
        email: email || '',
        phone: phone || '',
        equipment_interest: equipment_interest || '',
        rental_duration: rental_duration || '',
        project_details: project_details || '',
        status: 'New',
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    )
  }
}