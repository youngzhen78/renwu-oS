export const DEFAULT_CATEGORIES = ['工作', '生活', '健康'] as const

export const UNCATEGORIZED_TASK_ID = '__uncategorized__'

// 低饱和度分类配色：[背景色, 文字色, 选中背景色]
export const CATEGORY_COLORS: Record<string, { bg: string; text: string; activeBg: string; activeText: string }> = {
  '工作': { bg: '#EDF2F7', text: '#4A6FA5', activeBg: '#4A6FA5', activeText: '#FFFFFF' },
  '生活': { bg: '#EDF5EE', text: '#4A8A5A', activeBg: '#4A8A5A', activeText: '#FFFFFF' },
  '健康': { bg: '#F5EDEE', text: '#A05060', activeBg: '#A05060', activeText: '#FFFFFF' },
}

export function getCategoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? { bg: '#F3F4F6', text: '#6B7280', activeBg: '#6B7280', activeText: '#FFFFFF' }
}

export const TIME_SLOT_LABELS = {
  morning: '上午',
  afternoon: '下午',
  evening: '晚上',
} as const

export const RECURRENCE_LABELS = {
  daily: '每天',
  weekly: '每周',
} as const
