import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, existsSync } from 'fs'
import path from 'path'

export async function GET(req: NextRequest, { params }: { params: Promise<{ address: string }> }) {
  const { address: rawAddress } = await params
  const address = rawAddress.toLowerCase()
  const indexPath = path.join(process.cwd(), 'data/leaderboard/collectors-index.json')
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(indexPath) || !existsSync(collectorsPath)) {
    return NextResponse.json({ error: 'Leaderboard not computed yet' }, { status: 404 })
  }

  const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
  const rank = index[address]
  if (!rank) return NextResponse.json({ error: 'Wallet not found' }, { status: 404 })

  const collectors = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
  const collector = collectors[rank - 1] // 1-indexed rank
  return NextResponse.json(collector)
}
