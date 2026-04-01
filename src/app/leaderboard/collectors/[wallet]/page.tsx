import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import WalletCard from '@/components/leaderboard/WalletCard'

export async function generateStaticParams() {
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(collectorsPath)) {
    return []
  }

  try {
    const collectors = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    // Generate static params for top 100 only
    return collectors.slice(0, 100).map((c: any) => ({
      wallet: c.wallet
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ wallet: string }> }) {
  const { wallet } = await params
  const indexPath = path.join(process.cwd(), 'data/leaderboard/collectors-index.json')
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(indexPath) || !existsSync(collectorsPath)) {
    return {
      title: 'Wallet Not Found | purrfect.directory',
    }
  }

  try {
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
    const collectors = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    const rank = index[wallet.toLowerCase()]

    if (!rank) {
      return {
        title: 'Wallet Not Found | purrfect.directory',
      }
    }

    const collector = collectors[rank - 1]

    return {
      title: `${collector.ens || wallet.slice(0, 6) + '...' + wallet.slice(-4)} - Rank #${rank} | purrfect.directory`,
      description: `Conviction Score: ${collector.convictionScore} ${collector.badgeEmoji}. View full collector profile and stats.`,
      openGraph: {
        title: `${collector.ens || wallet} - Rank #${rank}`,
        description: `Conviction Score: ${collector.convictionScore}`,
        images: [{
          url: `/api/og?wallet=${wallet}&score=${collector.convictionScore}&badge=${collector.badge}&emoji=${encodeURIComponent(collector.badgeEmoji)}`,
          width: 1200,
          height: 630,
        }],
      },
    }
  } catch {
    return {
      title: 'Wallet Not Found | purrfect.directory',
    }
  }
}

export default async function WalletProfilePage({ params }: { params: Promise<{ wallet: string }> }) {
  const { wallet } = await params
  const indexPath = path.join(process.cwd(), 'data/leaderboard/collectors-index.json')
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(indexPath) || !existsSync(collectorsPath)) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Leaderboard Not Available</h1>
          <p className="text-gray-400">Run compute-conviction.ts to generate rankings.</p>
        </div>
      </main>
    )
  }

  try {
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
    const collectors = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    const rank = index[wallet.toLowerCase()]

    if (!rank) {
      return (
        <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Wallet Not Ranked</h1>
            <p className="text-gray-400">This wallet is not in the top 25,000 collectors.</p>
          </div>
        </main>
      )
    }

    const collector = collectors[rank - 1]

    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <div className="text-gray-400 mb-2">Rank</div>
            <div className="text-6xl font-bold text-[#f59e0b]">#{rank}</div>
          </div>

          <WalletCard collector={collector} />
        </div>
      </main>
    )
  } catch (e) {
    console.error('Error loading wallet:', e)
    notFound()
  }
}
