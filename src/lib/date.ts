// 所有日期用本地时间，避免 UTC 时区偏移问题

export function getToday(): string {
  const d = new Date()
  return toDateString(d)
}

export function getTomorrow(date?: string): string {
  const d = date ? new Date(date + 'T00:00:00') : new Date()
  d.setDate(d.getDate() + 1)
  return toDateString(d)
}

export function toDateString(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function isPastDate(date: string): boolean {
  return date < getToday()
}

export function compareDate(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

export function formatDateLabel(date: string): string {
  const today = getToday()
  const tomorrow = getTomorrow()
  if (date === today) return '今天'
  if (date === tomorrow) return '明天'
  const d = new Date(date + 'T00:00:00')
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

export function formatMonthLabel(date: string): string {
  const d = new Date(date + 'T00:00:00')
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
}

// 获取某月第一天 YYYY-MM-DD
export function getMonthStart(yearMonth: string): string {
  return yearMonth + '-01'
}

// 获取某月所有日期（含前后补齐的空白格，以周一为起点）
export interface CalendarDay {
  date: string
  isCurrentMonth: boolean
  isToday: boolean
}

export function buildMonthGrid(year: number, month: number, today?: string): CalendarDay[] {
  const firstDay = new Date(year, month - 1, 1)
  // 周一为起点，0=周日 → 6，1=周一 → 0
  let startDow = firstDay.getDay()
  startDow = startDow === 0 ? 6 : startDow - 1

  const days: CalendarDay[] = []

  // 前补
  for (let i = startDow - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, -i)
    days.push({ date: toDateString(d), isCurrentMonth: false, isToday: false })
  }

  // 当月
  const daysInMonth = new Date(year, month, 0).getDate()
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month - 1, i)
    const ds = toDateString(d)
    days.push({ date: ds, isCurrentMonth: true, isToday: ds === today })
  }

  // 后补到满 42 格
  let extra = 42 - days.length
  for (let i = 1; i <= extra; i++) {
    const d = new Date(year, month, i)
    days.push({ date: toDateString(d), isCurrentMonth: false, isToday: false })
  }

  return days
}

// 获取某日期所在周的 7 天（周一到周日）
export function buildWeekStrip(date: string, today?: string): CalendarDay[] {
  const d = new Date(date + 'T00:00:00')
  let dow = d.getDay()
  dow = dow === 0 ? 6 : dow - 1 // 0=周一
  const monday = new Date(d)
  monday.setDate(d.getDate() - dow)

  const days: CalendarDay[] = []
  for (let i = 0; i < 7; i++) {
    const cur = new Date(monday)
    cur.setDate(monday.getDate() + i)
    const ds = toDateString(cur)
    days.push({ date: ds, isCurrentMonth: true, isToday: ds === today })
  }
  return days
}

// 从 YYYY-MM-DD 提取年月
export function getYearMonth(date: string): { year: number; month: number } {
  const [y, m] = date.split('-').map(Number)
  return { year: y, month: m }
}

// 上个月 / 下个月
export function addMonths(year: number, month: number, delta: number): { year: number; month: number } {
  const d = new Date(year, month - 1 + delta, 1)
  return { year: d.getFullYear(), month: d.getMonth() + 1 }
}

// 获取星期几中文缩写
export const WEEKDAY_LABELS = ['一', '二', '三', '四', '五', '六', '日']

// 判断是否周末（周六=6，周日=0）
export function isWeekend(date: string): boolean {
  const d = new Date(date + 'T00:00:00')
  const dow = d.getDay()
  return dow === 0 || dow === 6
}
