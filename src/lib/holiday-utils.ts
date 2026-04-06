import { CHINESE_HOLIDAYS_2024, CHINESE_HOLIDAYS_2025, CHINESE_HOLIDAYS_2026, type Holiday } from './holidays'

export function getHolidayForDate(date: string): Holiday | undefined {
  const year = parseInt(date.split('-')[0], 10)
  const holidays = year === 2024 ? CHINESE_HOLIDAYS_2024 :
                   year === 2025 ? CHINESE_HOLIDAYS_2025 :
                   year === 2026 ? CHINESE_HOLIDAYS_2026 : []
  return holidays.find(h => h.date === date)
}

export function isHoliday(date: string): boolean {
  const holiday = getHolidayForDate(date)
  return holiday?.isPublic === true
}

export function isWeekendWorkDay(date: string): boolean {
  const holiday = getHolidayForDate(date)
  return holiday?.isWeekendWork === true
}

export function getHolidayName(date: string): string | undefined {
  const holiday = getHolidayForDate(date)
  return holiday?.name
}

export function getHolidayStyle(date: string): {
  backgroundColor?: string
  color?: string
  tooltip?: string
} {
  const holiday = getHolidayForDate(date)

  if (!holiday) {
    return {}
  }

  if (holiday.isPublic) {
    // 法定节假日：浅红色背景
    return {
      backgroundColor: '#FEF2F2',
      color: '#DC2626',
      tooltip: `${holiday.name}（法定节假日）`
    }
  } else if (holiday.isWeekendWork) {
    // 调休上班日：浅蓝色背景
    return {
      backgroundColor: '#EFF6FF',
      color: '#2563EB',
      tooltip: `${holiday.name}（调休上班）`
    }
  }

  return {}
}