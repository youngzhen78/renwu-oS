interface DailyInsightCardProps {
  insight: string
}

export default function DailyInsightCard({ insight }: DailyInsightCardProps) {
  return (
    <div className="mx-4 mb-2 px-4 py-3 bg-[#F7F9FC] rounded-2xl">
      <p className="text-sm text-gray-500 leading-relaxed">{insight}</p>
    </div>
  )
}
