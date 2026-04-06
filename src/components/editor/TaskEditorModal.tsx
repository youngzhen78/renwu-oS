'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { DEFAULT_CATEGORIES, getCategoryColor } from '@/lib/constants'
import type { TaskCategory } from '@/types'

export default function TaskEditorModal() {
  const {
    tasks,
    taskEditorOpen,
    editingTaskId,
    closeTaskEditor,
    createTask,
    updateTask,
    archiveTask,
  } = useAppStore()

  const editingTask = editingTaskId ? tasks.find((t) => t.id === editingTaskId) : undefined
  const isEdit = !!editingTask

  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [category, setCategory] = useState<TaskCategory>('工作')
  const [isImportant, setIsImportant] = useState(false)

  useEffect(() => {
    if (!taskEditorOpen) return

    if (editingTask) {
      setTitle(editingTask.title)
      setNote(editingTask.note ?? '')
      setCategory(editingTask.category)
      setIsImportant(editingTask.isImportant)
    } else {
      setTitle('')
      setNote('')
      setCategory('工作')
      setIsImportant(false)
    }
  }, [taskEditorOpen, editingTask])

  function handleSave() {
    if (!title.trim()) return
    const input = {
      title: title.trim(),
      note: note.trim() || undefined,
      category,
      isImportant,
    }
    if (isEdit && editingTaskId) {
      updateTask(editingTaskId, input)
    } else {
      createTask(input)
    }
    closeTaskEditor()
  }

  function handleArchive() {
    if (editingTaskId) {
      archiveTask(editingTaskId)
      closeTaskEditor()
    }
  }

  if (!taskEditorOpen) return null

  const allCategories = [
    ...DEFAULT_CATEGORIES,
    ...Array.from(new Set(tasks.map((t) => t.category))).filter(
      (c) => !DEFAULT_CATEGORIES.includes(c as never)
    ),
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={closeTaskEditor} />

      <div className="relative w-full max-w-[390px] bg-white rounded-t-3xl flex flex-col max-h-[90dvh]">
        {/* 拖动条 */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-full bg-gray-200" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3">
          <h2 className="text-base font-semibold text-gray-900">
            {isEdit ? '编辑任务' : '新建任务'}
          </h2>
          <button onClick={closeTaskEditor} className="p-1 text-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-4">
          {/* 标题 */}
          <input
            type="text"
            placeholder="任务名称"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-[15px] font-medium text-gray-900 placeholder-gray-300 bg-transparent outline-none border-b border-gray-100 pb-2"
            autoFocus
          />

          {/* 备注 */}
          <textarea
            placeholder="任务背景、目标或说明（可选）"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full text-sm text-gray-600 placeholder-gray-300 bg-gray-50 rounded-xl px-3 py-2.5 outline-none resize-none"
          />

          {/* 分类 */}
          <div>
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              分类
            </label>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((cat) => {
                const c = getCategoryColor(cat)
                const isActive = category === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: c.activeBg, color: c.activeText }
                        : { backgroundColor: '#F3F4F6', color: '#6B7280' }
                    }
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 重要 */}
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
              标记为重要
            </label>
            <button
              onClick={() => setIsImportant((i) => !i)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                isImportant ? 'bg-amber-400' : 'bg-gray-200'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  isImportant ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 pb-10 pt-3 space-y-2 border-t border-gray-100">
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="w-full py-3 rounded-xl text-sm font-semibold bg-[#378ADD] text-white disabled:opacity-40 hover:bg-[#185FA5] transition-colors"
          >
            {isEdit ? '保存' : '创建'}
          </button>

          {isEdit && (
            <button
              onClick={handleArchive}
              className="w-full py-3 rounded-xl text-sm font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              归档任务
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
