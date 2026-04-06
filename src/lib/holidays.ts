export interface Holiday {
  date: string      // YYYY-MM-DD 格式
  name: string      // 节日名称，如"元旦"
  isPublic: boolean // 是否为法定节假日
  isWeekendWork?: boolean // 是否为调休上班日
}

export const CHINESE_HOLIDAYS_2024: Holiday[] = [
  // 元旦
  { date: '2024-01-01', name: '元旦', isPublic: true },

  // 春节
  { date: '2024-02-10', name: '春节', isPublic: true },
  { date: '2024-02-11', name: '春节', isPublic: true },
  { date: '2024-02-12', name: '春节', isPublic: true },
  { date: '2024-02-13', name: '春节', isPublic: true },
  { date: '2024-02-14', name: '春节', isPublic: true },
  { date: '2024-02-15', name: '春节', isPublic: true },
  { date: '2024-02-16', name: '春节', isPublic: true },
  { date: '2024-02-17', name: '春节', isPublic: true },

  // 清明节
  { date: '2024-04-04', name: '清明节', isPublic: true },
  { date: '2024-04-05', name: '清明节', isPublic: true },
  { date: '2024-04-06', name: '清明节', isPublic: true },

  // 劳动节
  { date: '2024-05-01', name: '劳动节', isPublic: true },
  { date: '2024-05-02', name: '劳动节', isPublic: true },
  { date: '2024-05-03', name: '劳动节', isPublic: true },
  { date: '2024-05-04', name: '劳动节', isPublic: true },
  { date: '2024-05-05', name: '劳动节', isPublic: true },

  // 端午节
  { date: '2024-06-08', name: '端午节', isPublic: true },
  { date: '2024-06-09', name: '端午节', isPublic: true },
  { date: '2024-06-10', name: '端午节', isPublic: true },

  // 中秋节
  { date: '2024-09-15', name: '中秋节', isPublic: true },
  { date: '2024-09-16', name: '中秋节', isPublic: true },
  { date: '2024-09-17', name: '中秋节', isPublic: true },

  // 国庆节
  { date: '2024-10-01', name: '国庆节', isPublic: true },
  { date: '2024-10-02', name: '国庆节', isPublic: true },
  { date: '2024-10-03', name: '国庆节', isPublic: true },
  { date: '2024-10-04', name: '国庆节', isPublic: true },
  { date: '2024-10-05', name: '国庆节', isPublic: true },
  { date: '2024-10-06', name: '国庆节', isPublic: true },
  { date: '2024-10-07', name: '国庆节', isPublic: true },

  // 调休上班日 (周末上班)
  { date: '2024-02-04', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-02-18', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-04-07', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-04-28', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-05-11', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-09-14', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-09-29', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2024-10-12', name: '调休上班', isPublic: false, isWeekendWork: true },
]

export const CHINESE_HOLIDAYS_2025: Holiday[] = [
  // 元旦
  { date: '2025-01-01', name: '元旦', isPublic: true },

  // 春节 (预计，实际以国务院发布为准)
  { date: '2025-01-28', name: '春节', isPublic: true },
  { date: '2025-01-29', name: '春节', isPublic: true },
  { date: '2025-01-30', name: '春节', isPublic: true },
  { date: '2025-01-31', name: '春节', isPublic: true },
  { date: '2025-02-01', name: '春节', isPublic: true },
  { date: '2025-02-02', name: '春节', isPublic: true },
  { date: '2025-02-03', name: '春节', isPublic: true },

  // 清明节
  { date: '2025-04-04', name: '清明节', isPublic: true },
  { date: '2025-04-05', name: '清明节', isPublic: true },
  { date: '2025-04-06', name: '清明节', isPublic: true },

  // 劳动节
  { date: '2025-05-01', name: '劳动节', isPublic: true },
  { date: '2025-05-02', name: '劳动节', isPublic: true },
  { date: '2025-05-03', name: '劳动节', isPublic: true },
  { date: '2025-05-04', name: '劳动节', isPublic: true },
  { date: '2025-05-05', name: '劳动节', isPublic: true },

  // 端午节
  { date: '2025-05-31', name: '端午节', isPublic: true },
  { date: '2025-06-01', name: '端午节', isPublic: true },
  { date: '2025-06-02', name: '端午节', isPublic: true },

  // 中秋节
  { date: '2025-10-04', name: '中秋节', isPublic: true },
  { date: '2025-10-05', name: '中秋节', isPublic: true },
  { date: '2025-10-06', name: '中秋节', isPublic: true },

  // 国庆节
  { date: '2025-10-01', name: '国庆节', isPublic: true },
  { date: '2025-10-02', name: '国庆节', isPublic: true },
  { date: '2025-10-03', name: '国庆节', isPublic: true },
  { date: '2025-10-04', name: '国庆节', isPublic: true },
  { date: '2025-10-05', name: '国庆节', isPublic: true },
  { date: '2025-10-06', name: '国庆节', isPublic: true },
  { date: '2025-10-07', name: '国庆节', isPublic: true },

  // 调休上班日 (预计，实际以国务院发布为准)
  { date: '2025-01-26', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2025-02-08', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2025-04-27', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2025-05-10', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2025-09-28', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2025-10-11', name: '调休上班', isPublic: false, isWeekendWork: true },
]

export const CHINESE_HOLIDAYS_2026: Holiday[] = [
  // 元旦
  { date: '2026-01-01', name: '元旦', isPublic: true },

  // 春节（2026年正月初一为2月17日）
  { date: '2026-02-15', name: '春节', isPublic: true },
  { date: '2026-02-16', name: '春节', isPublic: true },
  { date: '2026-02-17', name: '春节', isPublic: true },
  { date: '2026-02-18', name: '春节', isPublic: true },
  { date: '2026-02-19', name: '春节', isPublic: true },
  { date: '2026-02-20', name: '春节', isPublic: true },
  { date: '2026-02-21', name: '春节', isPublic: true },

  // 清明节（4月4日）
  { date: '2026-04-04', name: '清明节', isPublic: true },
  { date: '2026-04-05', name: '清明节', isPublic: true },
  { date: '2026-04-06', name: '清明节', isPublic: true },

  // 劳动节
  { date: '2026-05-01', name: '劳动节', isPublic: true },
  { date: '2026-05-02', name: '劳动节', isPublic: true },
  { date: '2026-05-03', name: '劳动节', isPublic: true },
  { date: '2026-05-04', name: '劳动节', isPublic: true },
  { date: '2026-05-05', name: '劳动节', isPublic: true },

  // 端午节（农历五月初五，约6月20日）
  { date: '2026-06-19', name: '端午节', isPublic: true },
  { date: '2026-06-20', name: '端午节', isPublic: true },
  { date: '2026-06-21', name: '端午节', isPublic: true },

  // 中秋节（农历八月十五，约10月2日）
  { date: '2026-10-02', name: '中秋节', isPublic: true },
  { date: '2026-10-03', name: '中秋节', isPublic: true },
  { date: '2026-10-04', name: '中秋节', isPublic: true },

  // 国庆节
  { date: '2026-10-01', name: '国庆节', isPublic: true },
  { date: '2026-10-02', name: '国庆节', isPublic: true },
  { date: '2026-10-03', name: '国庆节', isPublic: true },
  { date: '2026-10-04', name: '国庆节', isPublic: true },
  { date: '2026-10-05', name: '国庆节', isPublic: true },
  { date: '2026-10-06', name: '国庆节', isPublic: true },
  { date: '2026-10-07', name: '国庆节', isPublic: true },

  // 调休上班日（预计，实际以国务院发布为准）
  { date: '2026-02-01', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2026-02-22', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2026-04-11', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2026-05-09', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2026-09-27', name: '调休上班', isPublic: false, isWeekendWork: true },
  { date: '2026-10-10', name: '调休上班', isPublic: false, isWeekendWork: true },
]

export function getAllHolidays(): Holiday[] {
  return [...CHINESE_HOLIDAYS_2024, ...CHINESE_HOLIDAYS_2025, ...CHINESE_HOLIDAYS_2026]
}