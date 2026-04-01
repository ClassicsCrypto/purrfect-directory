'use client'

import { useState, useEffect } from 'react'

const placeholders = [
  'Enter 0x address...',
  'Enter ENS name...',
  'Find your rank...',
]

interface Props {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export default function SearchInput({ value, onChange, onSubmit }: Props) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSubmit()
    }
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyPress={handleKeyPress}
      placeholder={placeholders[placeholderIndex]}
      className="flex-1 px-6 py-4 bg-gray-900 border border-purple-500/30 rounded-lg text-lg focus:outline-none focus:border-purple-500 transition-colors"
    />
  )
}
