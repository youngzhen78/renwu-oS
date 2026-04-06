'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import type { Item } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import { formatDateLabel } from '@/lib/date'
import { getCategoryColor, TIME_SLOT_LABELS } from '@/lib/constants'
import ConfirmDialog from '@/components/common/ConfirmDialog'

interface ItemRowProps {
  item: Item
  showDate?: boolean
}

export default function ItemRow({ item, showDate }: ItemRowProps) {
  const { tasks, completeItem, uncompleteItem, postponeItemToTomorrow, openEditItemEditor, deleteItem } =
    useAppStore()

  const task = item.taskId ? tasks.find((t) => t.id === item.taskId) : undefined
  const categoryColor = task ? getCategoryColor(task.category) : null
  const [confirmDelete, setConfirmDelete] = useState(false)

  const isCompleted = item.status === 'completed'
  const isOverdue = item.status === 'overdue'
  const isSkipped = item.status === 'skipped'
  const isDone = isCompleted || isSkipped

  function handleCircleClick() {
    if (isCompleted) {
      uncompleteItem(item.id)
    } else {
      completeItem(item.id)
    }
  }

  return (
    <>
      <div className="flex items-center gap-3 px-5 py-3 active:bg-gray-50 transition-colors">
        {/* 完成圆圈 */}
        <button
          onClick={handleCircleClick}
          className="flex-shrink-0 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-all"
          style={{
            borderColor: isCompleted ? '#9FE1CB' : isOverdue ? '#E24B4A' : '#D1D5DB',
            background: isCompleted ? '#9FE1CB' : 'transparent',
          }}
        >
          {isCompleted && (
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
              <path d="M1 4L4.2 7.5L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        {/* 主体内容 */}
        <div
          className="flex-1 min-w-0 cursor-pointer"
          onClick={() => openEditItemEditor(item.id)}
        >
          <p
            className="text-[14px] leading-snug truncate"
            style={{
              color: isDone ? '#9CA3AF' : '#111827',
              textDecoration: isDone ? 'line-through' : 'none',
            }}
          >
            {item.title}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-2 mt-0.5">
            {categoryColor && !isDone && (
              <span
                className="inline-flex items-center px-1.5 py-0 rounded-full text-[10px] font-medium leading-4"
                style={{ backgroundColor: categoryColor.bg, color: categoryColor.text }}
              >
                {task!.category}
              </span>
            )}
            {item.timeSlot && !isDone && (
              <span className="inline-flex items-center px-1.5 py-0 rounded-full text-[10px] font-medium leading-4 bg-gray-100 text-gray-500">
                {TIME_SLOT_LABELS[item.timeSlot]}
              </span>
            )}
            {item.isFocus && !isDone && (
              <span className="inline-flex items-center px-1.5 py-0 rounded-full text-[10px] font-medium leading-4 bg-amber-50 text-amber-600">
                重要
              </span>
            )}
            {showDate && (
              <span className="text-[11px] text-gray-400">{formatDateLabel(item.date)}</span>
            )}
            {isOverdue && (
              <span className="text-[11px] text-gray-400">已逾期</span>
            )}
            {isSkipped && (
              <span className="text-[11px] text-gray-400">已放弃</span>
            )}
            {item.note && !isDone && (
              <span className="text-[11px] text-gray-300 truncate max-w-[120px]">{item.note}</span>
            )}
          </div>
        </div>

        {/* 右侧操作 */}
        {!isDone && (
          <div className="flex items-center gap-1">
            {/* 进入编辑 */}
            <button
              onClick={() => openEditItemEditor(item.id)}
              className="p-1.5 text-gray-300 hover:text-gray-500 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* 已完成/跳过时可删除 */}
        {isDone && (
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-1.5 text-gray-200 hover:text-red-400 transition-colors text-[11px]"
          >
            删除
          </button>
        )}
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="删除事项"
        description={`确定删除「${item.title}」吗？`}
        confirmLabel="删除"
        onConfirm={() => {
          deleteItem(item.id)
          setConfirmDelete(false)
        }}
        onCancel={() => setConfirmDelete(false)}
        danger
      />
    </>
  )
}
