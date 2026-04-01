'use client'

import { useState } from 'react'

const FEEDBACK_TYPES = [
  { value: 'bug', label: 'Bug Report' },
  { value: 'listing', label: 'Listing Issue' },
  { value: 'correction', label: 'Data Correction' },
  { value: 'design', label: 'Design Feedback' },
]

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    message: '',
    pageUrl: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          pageUrl: formData.pageUrl || window.location.href,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', type: '', message: '', pageUrl: '' })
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
        <h1 className="text-5xl font-bold mb-4">Send Feedback</h1>
        <p className="text-xl text-gray-400 mb-12">
          Found a bug? Have suggestions? Let us know how we can improve.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Your Name (Optional)</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
              placeholder="Anonymous"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Feedback Type *</label>
            <select
              required
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
            >
              <option value="">Select a type</option>
              {FEEDBACK_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Message *</label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed] h-40"
              placeholder="Tell us what's on your mind..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Page URL (Optional)</label>
            <input
              type="url"
              value={formData.pageUrl}
              onChange={(e) => setFormData({ ...formData, pageUrl: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-[#7c3aed]"
              placeholder="Leave blank to use current page"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-4 bg-[#7c3aed] hover:bg-[#7c3aed]/80 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Feedback'}
          </button>

          {status === 'success' && (
            <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400">
              Thanks for your feedback! We'll review it soon.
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
