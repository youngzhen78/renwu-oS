export type TaskCategory = '工作' | '生活' | '健康' | string

export type TaskStatus = 'active' | 'archived'

export interface Task {
  id: string
  title: string
  note?: string
  category: TaskCategory
  isImportant: boolean
  status: TaskStatus
  createdAt: number
  updatedAt: number
}

export type TimeSlot = 'morning' | 'afternoon' | 'evening'

export type ItemStatus = 'pending' | 'completed' | 'overdue' | 'skipped'

export type RecurrenceType = 'daily' | 'weekly'

export interface Item {
  id: string
  title: string
  note?: string
  date: string
  timeSlot?: TimeSlot
  status: ItemStatus
  taskId?: string
  isRecurring: boolean
  recurrenceType?: RecurrenceType
  originalDate?: string
  completedAt?: number
  isFocus?: boolean
  createdAt: number
  updatedAt: number
}

export interface TaskInput {
  title: string
  note?: string
  category: TaskCategory
  isImportant: boolean
}

export interface ItemInput {
  title: string
  note?: string
  date: string
  timeSlot?: TimeSlot
  taskId?: string
  isRecurring: boolean
  recurrenceType?: RecurrenceType
  isFocus?: boolean
}

export type { DateDots } from '@/lib/item-utils'
