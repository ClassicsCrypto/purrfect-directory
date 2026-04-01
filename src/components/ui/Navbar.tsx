'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/directory', label: 'Directory' },
    { href: '/leaderboard/collectors', label: 'Leaderboard' },
    { href: '/leaderboard/ips', label: 'IP Rankings' },
    { href: '/events', label: 'Events' },
    { href: '/submit', label: 'Submit' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10"
         style={{ background: 'rgba(10,10,26,0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg" style={{ color: '#f8fafc' }}>
            <span className="text-2xl">🐱</span>
            <span style={{ color: '#7c3aed' }}>purrfect</span>
            <span className="text-white/60">.directory</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  color: pathname.startsWith(link.href) ? '#7c3aed' : 'rgba(248,250,252,0.7)',
                  background: pathname.startsWith(link.href) ? 'rgba(124,58,237,0.15)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link href="/leaderboard/collectors"
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={{ background: '#7c3aed', color: '#fff' }}>
            Find Your Rank
          </Link>
        </div>
      </div>
    </nav>
  )
}
