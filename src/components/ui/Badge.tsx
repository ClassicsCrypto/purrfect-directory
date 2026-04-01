interface Props {
  tier: string
  emoji: string
  score: number
}

export default function Badge({ tier, emoji, score }: Props) {
  const getColorClass = () => {
    if (score >= 800) return 'bg-amber-500/20 text-amber-400 border-amber-500'
    if (score >= 600) return 'bg-purple-500/20 text-purple-400 border-purple-500'
    if (score >= 400) return 'bg-cyan-500/20 text-cyan-400 border-cyan-500'
    return 'bg-gray-500/20 text-gray-400 border-gray-500'
  }

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${getColorClass()}`}>
      <span className="text-xl">{emoji}</span>
      <span className="font-semibold">{tier}</span>
    </div>
  )
}
