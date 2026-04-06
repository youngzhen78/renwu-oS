'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Pencil, Star, Plus, Trash2 } from 'lucide-react'
import type { Task } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import { UNCATEGORIZED_TASK_ID } from '@/lib/constants'
import {
  getPendingItemsForTask,
  getCompletedItemsForTask,
} from '@/lib/item-utils'
import ItemRow from '@/components/today/ItemRow'
import CompletedSection from '@/components/today/CompletedSection'
import EmptyState from '@/components/common/EmptyState'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import Badge from '@/components/common/Badge'
import SectionTitle from '@/components/common/SectionTitle'

interface TaskDetailViewProps {
  task: Task
}

export default function TaskDetailView({ task }: TaskDetailViewProps) {
  const router = useRouter()
  const { items, openNewItemEditor, openEditTaskEditor, deleteTask, archiveTask } = useAppStore()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const isUncategorized = task.id === UNCATEGORIZED_TASK_ID

  const pendingItems = useMemo(() => getPendingItemsForTask(items, task.id), [items, task.id])
  const completedItems = useMemo(() => getCompletedItemsForTask(items, task.id), [items, task.id])

  function handleDelete() {
    deleteTask(task.id)
    router.replace('/tasks')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-3">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-1 text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="flex-1" />
        {!isUncategorized && (
          <button
            onClick={() => openEditTaskEditor(task.id)}
            className="p-2 text-gray-400 hover:text-[#378ADD] transition-colors"
          >
            <Pencil size={18} />
          </button>
        )}
        {!isUncategorized && (
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      {/* 任务信息 */}
      <div className="px-5 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-2">
          {task.isImportant && (
            <Star size={16} className="text-amber-400 fill-amber-400" />
          )}
          <h1 className="text-xl font-bold text-gray-900">{task.title}</h1>
        </div>
        <Badge label={task.category} color="category" />
        {task.note && (
          <p className="text-sm text-gray-500 mt-3 leading-relaxed">{task.note}</p>
        )}
      </div>

      {/* 事项列表 */}
      <div className="flex-1 overflow-y-auto">
        {/* 待完成 */}
        {pendingItems.length > 0 && (
          <div>
            <SectionTitle title="待完成" count={pendingItems.length} />
            <div className="divide-y divide-gray-50">
              {pendingItems.map((item) => (
                <ItemRow key={item.id} item={item} showDate />
              ))}
            </div>
          </div>
        )}

        {pendingItems.length === 0 && completedItems.length === 0 && (
          <EmptyState message="这条任务线还没有事项" />
        )}

        {/* 已完成 */}
        <CompletedSection items={completedItems} />
      </div>

      {/* 添加事项 */}
      <div className="px-4 py-3 border-t border-gray-100 bg-white">
        <button
          onClick={() => openNewItemEditor({ taskId: task.id })}
          className="flex items-center gap-2 w-full px-4 py-3 rounded-2xl bg-gray-50 text-gray-400 hover:bg-[#E6F1FB] hover:text-[#378ADD] transition-colors text-sm"
        >
          <Plus size={18} />
          <span>添加事项</span>
        </button>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="删除任务"
        description={`确定删除「${task.title}」吗？该任务下的所有事项（含重复事项全部实例）将被同步删除，无法恢复。`}
        confirmLabel="删除"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
        danger
      />
    </div>
  )
}
