'use client'

import { useState, useEffect, useMemo } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { getItemsByDate, groupTodayItems } from '@/lib/item-utils'
import { generateDailyInsight } from '@/lib/insight'
import { formatDateLabel, getToday } from '@/lib/date'
import CalendarPanel from './CalendarPanel'
import DailyInsightCard from './DailyInsightCard'
import ItemRow from './ItemRow'
import CompletedSection from './CompletedSection'
import EmptyState from '@/components/common/EmptyState'
import QuickAddBar from './QuickAddBar'

export default function TodayView() {
  const { items, selectedDate, setSelectedDate } = useAppStore()
  const [today, setToday] = useState<string>('')

  useEffect(() => {
    // 只在客户端获取今天的日期，避免 hydration 错误
    const getToday = () => {
      const d = new Date()
      const y = d.getFullYear()
      const m = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      return `${y}-${m}-${day}`
    }
    setToday(getToday())
  }, [])

  const isToday = selectedDate === today

  const dayItems = useMemo(() => getItemsByDate(items, selectedDate), [items, selectedDate])
  const grouped = useMemo(() => groupTodayItems(dayItems), [dayItems])
  const insight = useMemo(() => generateDailyInsight(dayItems), [dayItems])

  const hasActiveItems = grouped.others.length > 0

  return (
    <div className="flex flex-col h-full">
      {/* 日历区域 */}
      <CalendarPanel
        selectedDate={selectedDate}
        items={items}
        onSelectDate={setSelectedDate}
      />

      {/* 日期标题 */}
      <div className="px-5 pt-3 pb-1">
        <h2 className="text-xl font-bold text-gray-900">
          {isToday ? '今天' : formatDateLabel(selectedDate)}
        </h2>
      </div>

      {/* 提示语（只在今天显示）*/}
      {isToday && <DailyInsightCard insight={insight} />}

      {/* 事项列表 */}
      <div className="flex-1 overflow-y-auto">
        {!hasActiveItems && grouped.completed.length === 0 && (
          <EmptyState message="今天还没有安排" />
        )}

        <CompletedSection items={grouped.completed} />
        {grouped.others.length > 0 && (
          <div className="divide-y divide-gray-50">
            {grouped.others.map((item) => (
              <ItemRow key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      {/* 快速添加 */}
      <QuickAddBar defaultDate={selectedDate} />
    </div>
  )
}
