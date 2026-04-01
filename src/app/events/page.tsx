import { readFileSync, existsSync } from 'fs'
import path from 'path'
import Link from 'next/link'

export const metadata = {
  title: 'Web3 Events | purrfect.directory',
  description: 'Discover upcoming Web3 conferences, meetups, and community events.',
}

export default function EventsPage() {
  const eventsPath = path.join(process.cwd(), 'data/seed/events.json')

  if (!existsSync(eventsPath)) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Web3 Events</h1>
          <p className="text-xl text-gray-400">No events data available yet.</p>
        </div>
      </main>
    )
  }

  const events = JSON.parse(readFileSync(eventsPath, 'utf-8'))

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">Web3 Events</h1>
        <p className="text-xl text-gray-400 mb-12">Conferences, meetups, and community gatherings</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event: any) => (
            <div key={event.slug} className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-[#7c3aed] transition-colors">
              <h3 className="text-2xl font-bold mb-3 text-[#7c3aed]">{event.name}</h3>

              {event.date && (
                <div className="flex items-center gap-2 mb-2 text-gray-400">
                  <span>📅</span>
                  <span>{event.date}</span>
                </div>
              )}

              {event.location && (
                <div className="flex items-center gap-2 mb-2 text-gray-400">
                  <span>📍</span>
                  <span>{event.location}</span>
                </div>
              )}

              {event.description && (
                <p className="text-gray-400 mb-4">{event.description}</p>
              )}

              {event.url && (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-[#7c3aed] hover:bg-[#7c3aed]/80 rounded-lg text-sm font-semibold transition-colors"
                >
                  Learn More →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
