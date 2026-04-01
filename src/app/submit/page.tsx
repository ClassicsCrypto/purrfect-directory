'use client'

import { useState } from 'react'

const CATEGORIES = [
  { value: 'exchanges', label: 'Exchanges' },
  { value: 'nft-ips', label: 'NFT IPs' },
  { value: 'games', label: 'Games' },
  { value: 'metaverses', label: 'Metaverses' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'events', label: 'Events' },
  { value: 'developer-resources', label: 'Dev Resources' },
  { value: 'gambling', label: 'Gambling' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'bridges', label: 'Bridges' },
]

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    category: '',
    description: '',
    email: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', url: '', category: '', description: '', email: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">Submit a Listing</h1>
        <p className="text-xl text-gray-400 mb-12">
          Help us build the most comprehensive Web3 directory. Submit your project or platform.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Project Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
              placeholder="e.g., Uniswap"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Website URL *</label>
            <input
              type="url"
              required
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Category *</label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Description *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed] h-32"
              placeholder="Brief description of your project..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Contact Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
              placeholder="your@email.com"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-4 bg-[#7c3aed] hover:bg-[#7c3aed]/80 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            {status === 'submitting' ? 'Submitting...' : 'Submit Listing'}
          </button>

          {status === 'success' && (
            <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400">
              Thanks for your submission! We'll review it and add it to the directory soon.
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400">
              Something went wrong. Please try again later.
            </div>
          )}
        </form>
      </div>
    </main>
  )
}
