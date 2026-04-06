'use client'

import { useParams, notFound } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'
import TaskDetailView from '@/components/tasks/TaskDetailView'

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { tasks } = useAppStore()
  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm">
        任务不存在
      </div>
    )
  }

  return <TaskDetailView task={task} />
}
