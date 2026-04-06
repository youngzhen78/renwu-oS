'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  buildMonthGrid,
  buildWeekStrip,
  getYearMonth,
  addMonths,
  isWeekend,
  WEEKDAY_LABELS,
  toDateString,
} from '@/lib/date'
import { getDateDots } from '@/lib/item-utils'
import { getHolidayStyle } from '@/lib/holiday-utils'
import type { Item } from '@/types'

const MONTH_HEIGHT = 316
const WEEK_HEIGHT = 102

interface CalendarPanelProps {
  selectedDate: string
  items: Item[]
  onSelectDate: (date: string) => void
}

export default function CalendarPanel({
  selectedDate,
  items,
  onSelectDate,
}: CalendarPanelProps) {
  const [collapsed, setCollapsed] = useState(false)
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

  const { year: initYear, month: initMonth } = getYearMonth(selectedDate)
  const [viewYear, setViewYear] = useState(initYear)
  const [viewMonth, setViewMonth] = useState(initMonth)

  const monthGrid = useMemo(
    () => buildMonthGrid(viewYear, viewMonth, today),
    [viewYear, viewMonth, today]
  )

  const weekStrip = useMemo(
    () => buildWeekStrip(selectedDate, today),
    [selectedDate, today]
  )

  function prevMonth() {
    const { year, month } = addMonths(viewYear, viewMonth, -1)
    setViewYear(year)
    setViewMonth(month)
  }

  function nextMonth() {
    const { year, month } = addMonths(viewYear, viewMonth, 1)
    setViewYear(year)
    setViewMonth(month)
  }

  function goToday() {
    if (!today) return
    const { year, month } = getYearMonth(today)
    setViewYear(year)
    setViewMonth(month)
    onSelectDate(today)
    setCollapsed((c) => !c)
  }

  function handleDayClick(date: string) {
    onSelectDate(date)
    // 月视图点击非当前月日期时，跳到对应月
    const { year, month } = getYearMonth(date)
    if (year !== viewYear || month !== viewMonth) {
      setViewYear(year)
      setViewMonth(month)
    }
  }

  const panelHeight = collapsed ? WEEK_HEIGHT : MONTH_HEIGHT

  return (
    <div
      className="overflow-hidden transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] bg-white"
      style={{ height: panelHeight }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <button
          onClick={prevMonth}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="上个月"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="text-sm font-semibold text-gray-800">
          {viewYear}年{viewMonth}月
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={goToday}
            className="text-xs px-2 py-0.5 rounded-full border border-[#378ADD] text-[#378ADD] hover:bg-[#E6F1FB] transition-colors"
          >
            {collapsed ? '日历' : '今天'}
          </button>
          <button
            onClick={nextMonth}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="下个月"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 px-2 pb-0.5">
        {WEEKDAY_LABELS.map((label, i) => (
          <div
            key={label}
            className="text-center text-[11px] font-medium"
            style={{ color: i >= 5 ? '#E24B4A' : '#378ADD' }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Month grid（展开时）*/}
      {!collapsed && (
        <div className="grid grid-cols-7 px-2">
          {monthGrid.map(({ date, isCurrentMonth, isToday }) => (
            <DayCell
              key={date}
              date={date}
              isCurrentMonth={isCurrentMonth}
              isToday={isToday}
              isSelected={date === selectedDate}
              items={items}
              onClick={() => handleDayClick(date)}
            />
          ))}
        </div>
      )}

      {/* Week strip（折叠时）*/}
      {collapsed && (
        <div className="grid grid-cols-7 px-2">
          {weekStrip.map(({ date, isCurrentMonth, isToday }) => (
            <DayCell
              key={date}
              date={date}
              isCurrentMonth={isCurrentMonth}
              isToday={isToday}
              isSelected={date === selectedDate}
              items={items}
              onClick={() => handleDayClick(date)}
            />
          ))}
        </div>
      )}

      {/* Handle */}
      <div
        className="flex justify-center items-center py-1 cursor-pointer"
        onClick={() => setCollapsed((c) => !c)}
      >
        <div
          style={{
            width: 36,
            height: 4,
            borderRadius: 4,
            background: '#E5E7EB',
          }}
        />
      </div>
    </div>
  )
}

interface DayCellProps {
  date: string
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
  items: Item[]
  onClick: () => void
}

function DayCell({ date, isCurrentMonth, isToday, isSelected, items, onClick }: DayCellProps) {
  const dots = useMemo(() => getDateDots(items, date), [items, date])
  const dayNum = parseInt(date.split('-')[2], 10)
  const weekend = isWeekend(date)
  const holidayStyle = getHolidayStyle(date)

  const isSelectedAndToday = isSelected && isToday
  const isSelectedOnly = isSelected && !isToday

  let numColor = '#111827'
  if (!isCurrentMonth) numColor = '#D1D5DB'
  else if (weekend) numColor = '#E24B4A'

  if (isSelectedAndToday || isToday) numColor = '#FFFFFF'
  if (isSelectedOnly) numColor = '#185FA5'

  // 应用节假日文字颜色（如果不是今天且不是选中状态）
  if (holidayStyle.color && !isToday && !isSelected) {
    numColor = holidayStyle.color
  }

  return (
    <div
      className="flex flex-col items-center py-0.5 cursor-pointer"
      style={{ height: 42 }}
      onClick={onClick}
    >
      {/* Number circle */}
      <div
        className="flex items-center justify-center font-medium text-[13px] transition-all"
        style={{
          width: 30,
          height: 30,
          borderRadius: '50%',
          background: isToday
            ? '#378ADD'
            : isSelectedOnly
            ? '#E6F1FB'
            : holidayStyle.backgroundColor || 'transparent',
          color: numColor,
        }}
      >
        {dayNum}
      </div>

      {/* Dots row */}
      <div className="flex gap-[2px] mt-0.5" style={{ height: 4 }}>
        {dots.recurring > 0 && (
          <div className="rounded-full" style={{ width: 4, height: 4, background: '#FBBF24' }} />
        )}
        {dots.nonRecurring > 0 && (
          <div className="rounded-full" style={{ width: 4, height: 4, background: '#378ADD' }} />
        )}
        {dots.focus > 0 && (
          <div className="rounded-full" style={{ width: 4, height: 4, background: '#E24B4A' }} />
        )}
      </div>
    </div>
  )
}
