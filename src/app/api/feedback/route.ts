import { NextRequest, NextResponse } from 'next/server'
import { createFeedbackEntry } from '@/lib/notion'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    await createFeedbackEntry(body)
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: 'Failed to submit' }, { status: 500 })
  }
}
