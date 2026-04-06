import type { Item, TimeSlot } from '@/types'
import { getToday, getTomorrow } from './date'

export function getItemsByDate(items: Item[], date: string): Item[] {
  return items.filter((i) => i.date === date)
}

export interface GroupedTodayItems {
  focus: Item[]
  morning: Item[]
  afternoon: Item[]
  evening: Item[]
  others: Item[]
  completed: Item[]
}

export function groupTodayItems(items: Item[]): GroupedTodayItems {
  const slotOrder: Record<string, number> = { morning: 0, afternoon: 1, evening: 2 }
  const active = items
    .filter((i) => i.status !== 'completed' && i.status !== 'skipped')
    .sort((a, b) => {
      const sa = a.timeSlot ? slotOrder[a.timeSlot] : 3
      const sb = b.timeSlot ? slotOrder[b.timeSlot] : 3
      return sa - sb
    })
  const completed = items.filter((i) => i.status === 'completed' || i.status === 'skipped')

  return {
    focus: [],
    morning: [],
    afternoon: [],
    evening: [],
    others: active,
    completed,
  }
}

export function getPendingItemsForTask(items: Item[], taskId: string): Item[] {
  const taskItems = items.filter(
    (i) => i.taskId === taskId && i.status !== 'completed' && i.status !== 'skipped'
  )

  // 重复事项只展示一条（最早日期的模板），非重复事项全部展示
  const recurringTemplates = new Map<string, Item>()
  const result: Item[] = []

  for (const item of taskItems) {
    if (!item.isRecurring) {
      result.push(item)
    } else {
      const existing = recurringTemplates.get(item.title)
      if (!existing || item.date < existing.date) {
        recurringTemplates.set(item.title, item)
      }
    }
  }

  Array.from(recurringTemplates.values()).forEach((template) => {
    result.push(template)
  })

  return result
}

export function getCompletedItemsForTask(items: Item[], taskId: string): Item[] {
  return items.filter(
    (i) => i.taskId === taskId && (i.status === 'completed' || i.status === 'skipped')
  )
}

export function countOpenItemsForTask(items: Item[], taskId: string): number {
  return getPendingItemsForTask(items, taskId).length
}

// 生成循环事项：检查指定日期是否已存在对应的 recurring item，没有则生成
export function generateRecurringItemsForDate(items: Item[], date: string): Item[] {
  const newItems: Item[] = []

  // 对每个 (title, taskId) 组合，只取 date 最早的那条作为模板，
  // 防止生成的实例被重复当作模板导致指数增长
  const templateMap = new Map<string, Item>()
  for (const item of items) {
    if (!item.isRecurring) continue
    const key = `${item.title}::${item.taskId ?? ''}`
    const existing = templateMap.get(key)
    if (!existing || item.date < existing.date) {
      templateMap.set(key, item)
    }
  }

  Array.from(templateMap.values()).forEach((template) => {
    const alreadyExists = items.some(
      (i) =>
        i.title === template.title &&
        i.taskId === template.taskId &&
        i.date === date &&
        i.isRecurring
    )
    if (alreadyExists) return

    if (template.recurrenceType === 'daily') {
      newItems.push(makeRecurringInstance(template, date))
    } else if (template.recurrenceType === 'weekly') {
      if (getDow(template.date) === getDow(date)) {
        newItems.push(makeRecurringInstance(template, date))
      }
    }
  })

  return newItems
}

// 生成循环事项：检查今天是否已存在对应的 recurring item，没有则生成
export function generateRecurringItems(items: Item[]): Item[] {
  return generateRecurringItemsForDate(items, getToday())
}

function getDow(date: string): number {
  return new Date(date + 'T00:00:00').getDay()
}

function makeRecurringInstance(template: Item, date: string): Item {
  return {
    ...template,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date,
    status: 'pending',
    completedAt: undefined,
    originalDate: undefined,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}

// 获取某日期每个类型的事项数（用于日历小点）
export interface DateDots {
  recurring: number    // 黄色：重复事项
  nonRecurring: number // 蓝色：非重复事项
  focus: number        // 红色：今日重点事项
}

export function getDateDots(items: Item[], date: string): DateDots {
  const dayItems = getItemsByDate(items, date)
  const counts = { recurring: 0, nonRecurring: 0, focus: 0 }

  dayItems.forEach(item => {
    // 所有状态都计入小点（删除才消失，完成不消失）
    if (item.isFocus) {
      counts.focus++
    } else if (item.isRecurring) {
      counts.recurring++
    } else {
      counts.nonRecurring++
    }
  })

  // 对于未来日期，若无已存储的重复事项，虚拟推算是否有重复事项应出现
  // 同样只取每个 (title, taskId) 的最早模板，避免重复计数
  if (counts.recurring === 0 && date > getToday()) {
    const templateMap = new Map<string, Item>()
    for (const item of items) {
      if (!item.isRecurring || item.status === 'completed' || item.status === 'skipped') continue
      const key = `${item.title}::${item.taskId ?? ''}`
      const existing = templateMap.get(key)
      if (!existing || item.date < existing.date) {
        templateMap.set(key, item)
      }
    }
    const dateDow = getDow(date)
    Array.from(templateMap.values()).some((t) => {
      if (t.recurrenceType === 'daily') {
        counts.recurring = 1
        return true
      } else if (t.recurrenceType === 'weekly' && getDow(t.date) === dateDow) {
        counts.recurring = 1
        return true
      }
      return false
    })
  }

  // 每个日期最多显示3个小点，每个颜色类型最多1个
  return {
    recurring: counts.recurring > 0 ? 1 : 0,
    nonRecurring: counts.nonRecurring > 0 ? 1 : 0,
    focus: counts.focus > 0 ? 1 : 0
  }
}
