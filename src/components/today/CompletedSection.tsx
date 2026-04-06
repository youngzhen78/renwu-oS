'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Item } from '@/types'
import ItemRow from './ItemRow'

interface CompletedSectionProps {
  items: Item[]
}

export default function CompletedSection({ items }: CompletedSectionProps) {
  const [expanded, setExpanded] = useState(true)

  if (items.length === 0) return null

  return (
    <div className="mt-1">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex items-center gap-1.5 px-5 py-2 text-[12px] font-semibold text-gray-400 uppercase tracking-wide w-full text-left"
      >
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        已完成 {items.length}
      </button>

      {expanded && (
        <div className="divide-y divide-gray-50">
          {items.map((item) => (
            <ItemRow key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}
