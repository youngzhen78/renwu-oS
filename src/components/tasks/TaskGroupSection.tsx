import type { Task } from '@/types'
import TaskCard from './TaskCard'

interface TaskGroupSectionProps {
  category: string
  tasks: Task[]
}

export default function TaskGroupSection({ category, tasks }: TaskGroupSectionProps) {
  if (tasks.length === 0) return null

  return (
    <div className="mb-1">
      <div className="px-5 pt-2 pb-0.5">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
          {category}
        </span>
      </div>
      <div className="divide-y divide-gray-50">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}
