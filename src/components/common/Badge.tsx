import { getCategoryColor } from '@/lib/constants'

interface BadgeProps {
  label: string
  color?: 'blue' | 'green' | 'gray' | 'red' | 'category'
}

const colorMap = {
  blue: 'bg-[#E6F1FB] text-[#185FA5]',
  green: 'bg-emerald-50 text-emerald-700',
  gray: 'bg-gray-100 text-gray-500',
  red: 'bg-red-50 text-red-500',
  category: '',
}

export default function Badge({ label, color = 'gray' }: BadgeProps) {
  if (color === 'category') {
    const c = getCategoryColor(label)
    return (
      <span
        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium"
        style={{ backgroundColor: c.bg, color: c.text }}
      >
        {label}
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${colorMap[color]}`}>
      {label}
    </span>
  )
}
