import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    // Placeholder - in production would save to database or notion
    console.log('New submission:', body)
    return NextResponse.json({ success: true, message: 'Submission received' })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to process submission' }, { status: 500 })
  }
}
