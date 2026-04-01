import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  const wallet = req.nextUrl.searchParams.get('wallet') || '0x...'
  const score = req.nextUrl.searchParams.get('score') || '500'
  const badge = req.nextUrl.searchParams.get('badge') || 'Collector'
  const emoji = req.nextUrl.searchParams.get('emoji') || '🌓'

  return new ImageResponse(
    (
      <div style={{
        width: '1200px', height: '630px',
        background: '#0a0a1a',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        fontFamily: 'sans-serif', color: '#f8fafc',
      }}>
        <div style={{ fontSize: '20px', color: '#6b7280', marginBottom: '20px' }}>🐱 purrfect.directory</div>
        <div style={{ fontSize: '120px', fontWeight: 'bold', color: '#7c3aed' }}>{score}</div>
        <div style={{ fontSize: '40px', marginTop: '10px' }}>{emoji} {badge}</div>
        <div style={{ fontSize: '24px', color: '#6b7280', marginTop: '20px' }}>
          {wallet.slice(0, 6)}...{wallet.slice(-4)}
        </div>
        <div style={{ fontSize: '18px', color: '#4b5563', marginTop: '30px' }}>
          Verify your rank at purrfect.directory
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
