'use client'

import { useState, useEffect } from 'react'
import { useEveningReviewStore } from '@/store/useEveningReviewStore'
import { useAppStore } from '@/store/useAppStore'
import { getTomorrow } from '@/lib/date'

export default function EveningReviewModal() {
  const { isReviewOpen, pendingReviewItems, closeReview, markAsReviewed } = useEveningReviewStore()
  const { postponeItemToDate, skipItem } = useAppStore()
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  // 当模态框打开时，默认全选
  useEffect(() => {
    if (isReviewOpen) {
      setSelectedIds(new Set(pendingReviewItems.map(item => item.id)))
    }
  }, [isReviewOpen, pendingReviewItems])

  if (!isReviewOpen) return null

  const handlePostponeSelected = () => {
    const tomorrow = getTomorrow()
    selectedIds.forEach(id => postponeItemToDate(id, tomorrow))
    markAsReviewed()
    closeReview()
  }

  const handleSkipSelected = () => {
    selectedIds.forEach(id => skipItem(id))
    markAsReviewed()
    closeReview()
  }

  const handlePostponeCustom = () => {
    // 简单实现：延期到明天
    // 未来可以扩展为选择具体日期
    handlePostponeSelected()
  }

  const toggleAll = () => {
    if (selectedIds.size === pendingReviewItems.length) {
      // 全部已选中，取消全选
      setSelectedIds(new Set())
    } else {
      // 不全选，则全选
      setSelectedIds(new Set(pendingReviewItems.map(item => item.id)))
    }
  }

  const toggleItem = (itemId: string) => {
    const newSet = new Set(selectedIds)
    if (newSet.has(itemId)) {
      newSet.delete(itemId)
    } else {
      newSet.add(itemId)
    }
    setSelectedIds(newSet)
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm max-h-[80vh] flex flex-col">
        {/* 标题 */}
        <div className="p-6 pb-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            晚间回顾
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            今日有 {pendingReviewItems.length} 个未完成事项
          </p>
        </div>

        {/* 事项列表 */}
        <div className="flex-1 overflow-y-auto p-6 pt-4">
          <div className="space-y-3">
            {/* 全选控件 */}
            <div className="flex items-center gap-3 pb-2 border-b">
              <input
                type="checkbox"
                id="select-all"
                checked={selectedIds.size === pendingReviewItems.length && pendingReviewItems.length > 0}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-gray-300 text-[#378ADD] focus:ring-[#378ADD]"
              />
              <label htmlFor="select-all" className="text-sm text-gray-700">
                {selectedIds.size === pendingReviewItems.length ? '取消全选' : '全选'}
              </label>
              <span className="text-xs text-gray-400 ml-auto">
                {selectedIds.size} / {pendingReviewItems.length}
              </span>
            </div>

            {/* 事项列表 */}
            {pendingReviewItems.map(item => (
              <div key={item.id} className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id={`item-${item.id}`}
                  checked={selectedIds.has(item.id)}
                  onChange={() => toggleItem(item.id)}
                  className="h-4 w-4 mt-0.5 rounded border-gray-300 text-[#378ADD] focus:ring-[#378ADD]"
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`item-${item.id}`}
                    className="text-sm text-gray-900 cursor-pointer block"
                  >
                    {item.title}
                  </label>
                  {item.note && (
                    <p className="text-xs text-gray-400 mt-0.5 truncate">{item.note}</p>
                  )}
                  {item.status === 'overdue' && (
                    <span className="inline-block text-xs text-[#E24B4A] mt-0.5">已逾期</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="p-6 pt-4 border-t space-y-3">
          <div className="flex gap-3">
            <button
              onClick={handlePostponeSelected}
              disabled={selectedIds.size === 0}
              className="flex-1 py-3 bg-[#378ADD] text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#2A7ACC] transition-colors"
            >
              延期至明天 ({selectedIds.size})
            </button>
            <button
              onClick={handleSkipSelected}
              disabled={selectedIds.size === 0}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
            >
              跳过 ({selectedIds.size})
            </button>
          </div>

          <button
            onClick={() => {
              markAsReviewed()
              closeReview()
            }}
            className="w-full py-2.5 text-gray-500 text-sm hover:text-gray-700 transition-colors"
          >
            今日已回顾，无需操作
          </button>
        </div>
      </div>
    </div>
  )
}