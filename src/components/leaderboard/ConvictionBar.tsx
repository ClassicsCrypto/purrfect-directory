'use client'

interface Props {
  score: number
  maxScore?: number
}

export default function ConvictionBar({ score, maxScore = 1000 }: Props) {
  const percentage = Math.min((score / maxScore) * 100, 100)

  // Color changes by tier
  const getColor = () => {
    if (score >= 800) return 'bg-amber-500'
    if (score >= 600) return 'bg-purple-500'
    if (score >= 400) return 'bg-cyan-500'
    return 'bg-gray-500'
  }

  return (
    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
      <div
        className={`h-full ${getColor()} transition-all duration-500 ease-out`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
