interface SectionTitleProps {
  title: string
  count?: number
}

export default function SectionTitle({ title, count }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-1.5 px-5 py-2">
      <span className="text-[12px] font-semibold text-gray-400 uppercase tracking-wide">
        {title}
      </span>
      {count !== undefined && count > 0 && (
        <span className="text-[11px] text-gray-300">{count}</span>
      )}
    </div>
  )
}
