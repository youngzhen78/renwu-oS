'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getToday } from '@/lib/date'
import { TIME_SLOT_LABELS, RECURRENCE_LABELS, DEFAULT_CATEGORIES } from '@/lib/constants'
import type { TimeSlot, RecurrenceType } from '@/types'

export default function ItemEditorModal() {
  const {
    items,
    tasks,
    itemEditorOpen,
    editingItemId,
    itemEditorDefaults,
    selectedDate,
    closeItemEditor,
    createItem,
    updateItem,
    deleteItem,
    deleteRecurringGroup,
  } = useAppStore()

  const editingItem = editingItemId ? items.find((i) => i.id === editingItemId) : undefined
  const isEdit = !!editingItem

  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState<TimeSlot | ''>('')
  const [taskId, setTaskId] = useState<string>('')
  const [isRecurring, setIsRecurring] = useState(false)
  const [recurrenceType, setRecurrenceType] = useState<RecurrenceType>('daily')
  const [isFocus, setIsFocus] = useState(false)

  useEffect(() => {
    // 只在客户端获取今天的日期，避免 hydration 错误
    const getToday = () => {
      const d = new Date()
      const y = d.getFullYear()
      const m = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      return `${y}-${m}-${day}`
    }
    setDate(getToday())
  }, [])

  // 初始化表单
  useEffect(() => {
    if (!itemEditorOpen) return

    if (editingItem) {
      setTitle(editingItem.title)
      setNote(editingItem.note ?? '')
      setDate(editingItem.date)
      setTimeSlot(editingItem.timeSlot ?? '')
      setTaskId(editingItem.taskId ?? '')
      setIsRecurring(editingItem.isRecurring)
      setRecurrenceType(editingItem.recurrenceType ?? 'daily')
      setIsFocus(editingItem.isFocus ?? false)
    } else {
      setTitle('')
      setNote('')
      setDate(itemEditorDefaults?.date ?? selectedDate)
      setTimeSlot('')
      setTaskId(itemEditorDefaults?.taskId ?? '')
      setIsRecurring(false)
      setRecurrenceType('daily')
      setIsFocus(false)
    }
  }, [itemEditorOpen, editingItem, itemEditorDefaults, selectedDate])

  function handleSave() {
    if (!title.trim()) return

    const input = {
      title: title.trim(),
      note: note.trim() || undefined,
      date,
      timeSlot: timeSlot || undefined,
      taskId: taskId || undefined,
      isRecurring,
      recurrenceType: isRecurring ? recurrenceType : undefined,
      isFocus,
    }

    if (isEdit && editingItemId) {
      updateItem(editingItemId, input)
    } else {
      createItem(input)
    }
    closeItemEditor()
  }

  function handleDelete() {
    if (editingItemId) {
      deleteItem(editingItemId)
      closeItemEditor()
    }
  }

  function handleDeleteAll() {
    if (editingItemId) {
      deleteRecurringGroup(editingItemId)
      closeItemEditor()
    }
  }

  if (!itemEditorOpen) return null

  const activeTasks = tasks.filter((t) => t.status === 'active')

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30" onClick={closeItemEditor} />

      {/* Sheet */}
      <div className="relative w-full max-w-[390px] bg-white rounded-t-3xl flex flex-col max-h-[90dvh]">
        {/* 顶部拖动条 */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-full bg-gray-200" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3">
          <h2 className="text-base font-semibold text-gray-900">
            {isEdit ? '编辑事项' : '新建事项'}
          </h2>
          <button onClick={closeItemEditor} className="p-1 text-gray-400">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-4">
          {/* 标题 */}
          <input
            type="text"
            placeholder="事项标题"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-[15px] font-medium text-gray-900 placeholder-gray-300 bg-transparent outline-none border-b border-gray-100 pb-2"
            autoFocus
          />

          {/* 备注 */}
          <textarea
            placeholder="备注（可选）"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="w-full text-sm text-gray-600 placeholder-gray-300 bg-gray-50 rounded-xl px-3 py-2.5 outline-none resize-none"
          />

          {/* 日期 */}
          <div>
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              日期
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-50 rounded-xl px-3 py-2.5 text-sm text-gray-700 outline-none"
            />
          </div>

          {/* 时间段 */}
          <div>
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              时间段（可选）
            </label>
            <div className="flex gap-2">
              {(['', 'morning', 'afternoon', 'evening'] as const).map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTimeSlot(slot)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                    timeSlot === slot
                      ? 'bg-[#378ADD] text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {slot === '' ? '不设置' : TIME_SLOT_LABELS[slot]}
                </button>
              ))}
            </div>
          </div>

          {/* 所属任务 */}
          <div>
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block mb-1.5">
              所属任务（可选）
            </label>
            <select
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              className="w-full bg-gray-50 rounded-xl px-3 py-2.5 text-sm text-gray-700 outline-none"
            >
              <option value="">无</option>
              {activeTasks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          {/* 重复 */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                重复
              </label>
              <button
                onClick={() => setIsRecurring((r) => !r)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  isRecurring ? 'bg-[#378ADD]' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    isRecurring ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {isRecurring && (
              <div className="flex gap-2 mt-2">
                {(['daily', 'weekly'] as RecurrenceType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setRecurrenceType(type)}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                      recurrenceType === type
                        ? 'bg-[#378ADD] text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {RECURRENCE_LABELS[type]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 今日重点 */}
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
              今日重点
            </label>
            <button
              onClick={() => setIsFocus((f) => !f)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                isFocus ? 'bg-[#378ADD]' : 'bg-gray-200'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  isFocus ? 'translate-x-5' : 'translate-x-0'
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

          {isEdit && !isRecurring && (
            <button
              onClick={handleDelete}
              className="w-full py-3 rounded-xl text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
            >
              删除事项
            </button>
          )}

          {isEdit && isRecurring && (
            <>
              <button
                onClick={handleDelete}
                className="w-full py-3 rounded-xl text-sm font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                仅删除此条
              </button>
              <button
                onClick={handleDeleteAll}
                className="w-full py-3 rounded-xl text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
              >
                删除所有重复事项
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
