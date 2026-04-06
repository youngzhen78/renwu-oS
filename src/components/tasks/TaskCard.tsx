'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'
import type { Task } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import { countOpenItemsForTask } from '@/lib/item-utils'
import { getCategoryColor, UNCATEGORIZED_TASK_ID } from '@/lib/constants'

interface TaskCardProps {
  task: Task
}

export default function TaskCard({ task }: TaskCardProps) {
  const { items } = useAppStore()
  const openCount = countOpenItemsForTask(items, task.id)
  const c = getCategoryColor(task.category)
  const isUncategorized = task.id === UNCATEGORIZED_TASK_ID

  return (
    <Link href={`/tasks/${task.id}`} className="block">
      <div className="flex items-center gap-3 px-5 py-2.5 active:bg-gray-50 transition-colors">
        {/* 左侧分类色条 */}
        <div className="w-1 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: c.activeBg }} />

        {/* 内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            {task.isImportant && (
              <Star size={11} className="text-amber-400 fill-amber-400 flex-shrink-0" />
            )}
            <span className="text-[14px] font-medium text-gray-800 truncate">{task.title}</span>
          </div>
          {openCount > 0 && (
            <span className="text-[11px] text-gray-400">{openCount} 项待完成</span>
          )}
        </div>

        {/* 右侧分类标签（无分类不显示） */}
        {!isUncategorized && (
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: c.bg, color: c.text }}
          >
            {task.category}
          </span>
        )}
      </div>
    </Link>
  )
}
