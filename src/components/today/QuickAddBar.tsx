'use client'

import { Plus } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'

interface QuickAddBarProps {
  defaultDate: string
}

export default function QuickAddBar({ defaultDate }: QuickAddBarProps) {
  const { openNewItemEditor } = useAppStore()

  return (
    <div className="px-4 py-3 border-t border-gray-100 bg-white">
      <button
        onClick={() => openNewItemEditor({ date: defaultDate })}
        className="flex items-center gap-2 w-full px-4 py-3 rounded-2xl bg-gray-50 text-gray-400 hover:bg-[#E6F1FB] hover:text-[#378ADD] transition-colors text-sm"
      >
        <Plus size={18} />
        <span>添加事项</span>
      </button>
    </div>
  )
}
