import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t mt-20" style={{ borderColor: 'rgba(255,255,255,0.08)', background: '#0a0a1a' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-lg font-bold mb-4">🐱 purrfect.directory</div>
            <p className="text-sm text-white/40">Every corner of Web3. One place.</p>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">Directory</div>
            <ul className="space-y-2 text-sm">
              {['Exchanges', 'NFT IPs', 'Games', 'Metaverses', 'Analytics'].map(cat => (
                <li key={cat}><Link href={`/directory/${cat.toLowerCase().replace(' ', '-')}`} className="text-white/40 hover:text-white transition-colors">{cat}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">Rankings</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/leaderboard/collectors" className="text-white/40 hover:text-white transition-colors">Collector Leaderboard</Link></li>
              <li><Link href="/leaderboard/ips" className="text-white/40 hover:text-white transition-colors">IP Rankings</Link></li>
              <li><Link href="/events" className="text-white/40 hover:text-white transition-colors">Events</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">Contribute</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/submit" className="text-white/40 hover:text-white transition-colors">Submit a Listing</Link></li>
              <li><Link href="/feedback" className="text-white/40 hover:text-white transition-colors">Give Feedback</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
             style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="text-xs text-white/30">© 2026 purrfect.directory. Data updated weekly.</p>
          <p className="text-xs text-white/30">25,000+ collectors ranked • 131 listings • 10 categories</p>
        </div>
      </div>
    </footer>
  )
}
