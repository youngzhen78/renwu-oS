'use client'

import { useMemo } from 'react'
import { Plus } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { DEFAULT_CATEGORIES } from '@/lib/constants'
import TaskGroupSection from './TaskGroupSection'
import EmptyState from '@/components/common/EmptyState'

export default function TasksView() {
  const { tasks, openNewTaskEditor } = useAppStore()

  const activeTasks = useMemo(() => tasks.filter((t) => t.status === 'active'), [tasks])

  const grouped = useMemo(() => {
    const result: Record<string, typeof activeTasks> = {}
    const categories = [
      ...DEFAULT_CATEGORIES,
      ...Array.from(new Set(activeTasks.map((t) => t.category))).filter(
        (c) => !DEFAULT_CATEGORIES.includes(c as never)
      ),
    ]
    for (const cat of categories) {
      const group = activeTasks.filter((t) => t.category === cat)
      if (group.length > 0) result[cat] = group
    }
    return result
  }, [activeTasks])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">任务</h1>
        <button
          onClick={openNewTaskEditor}
          className="w-9 h-9 rounded-full bg-[#378ADD] flex items-center justify-center shadow-sm hover:bg-[#185FA5] transition-colors"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      {/* 列表 */}
      <div className="flex-1 overflow-y-auto pb-4">
        {activeTasks.length === 0 && (
          <EmptyState message="还没有任务，点击右上角添加" />
        )}

        {Object.entries(grouped).map(([category, catTasks]) => (
          <TaskGroupSection key={category} category={category} tasks={catTasks} />
        ))}
      </div>
    </div>
  )
}
