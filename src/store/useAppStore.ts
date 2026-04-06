'use client'

import { create } from 'zustand'
import type { Task, Item, TaskInput, ItemInput } from '@/types'
import { loadTasks, saveTasks, loadItems, saveItems } from '@/lib/storage'
import { getToday, getTomorrow } from '@/lib/date'
import { generateRecurringItems, generateRecurringItemsForDate } from '@/lib/item-utils'
import { UNCATEGORIZED_TASK_ID } from '@/lib/constants'

function genId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

interface AppState {
  tasks: Task[]
  items: Item[]

  selectedDate: string

  itemEditorOpen: boolean
  editingItemId?: string
  itemEditorDefaults?: { date?: string; taskId?: string }

  taskEditorOpen: boolean
  editingTaskId?: string

  // Actions: date
  setSelectedDate: (date: string) => void

  // Actions: item editor
  openNewItemEditor: (payload?: { date?: string; taskId?: string }) => void
  openEditItemEditor: (itemId: string) => void
  closeItemEditor: () => void

  // Actions: task editor
  openNewTaskEditor: () => void
  openEditTaskEditor: (taskId: string) => void
  closeTaskEditor: () => void

  // Actions: tasks
  createTask: (input: TaskInput) => void
  updateTask: (taskId: string, input: TaskInput) => void
  deleteTask: (taskId: string) => void
  archiveTask: (taskId: string) => void

  // Actions: items
  createItem: (input: ItemInput) => void
  updateItem: (itemId: string, input: ItemInput) => void
  deleteItem: (itemId: string) => void
  deleteRecurringGroup: (itemId: string) => void
  completeItem: (itemId: string) => void
  uncompleteItem: (itemId: string) => void
  postponeItemToTomorrow: (itemId: string) => void
  postponeItemToDate: (itemId: string, date: string) => void
  skipItem: (itemId: string) => void

  // Actions: maintenance
  refreshOverdueItems: () => void
  initStore: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  tasks: [],
  items: [],
  selectedDate: getToday(),

  itemEditorOpen: false,
  editingItemId: undefined,
  itemEditorDefaults: undefined,

  taskEditorOpen: false,
  editingTaskId: undefined,

  setSelectedDate: (date) => {
    const items = get().items
    const newRecurring = generateRecurringItemsForDate(items, date)
    if (newRecurring.length > 0) {
      const finalItems = [...items, ...newRecurring]
      set({ items: finalItems, selectedDate: date })
      saveItems(finalItems)
    } else {
      set({ selectedDate: date })
    }
  },

  openNewItemEditor: (payload) =>
    set({
      itemEditorOpen: true,
      editingItemId: undefined,
      itemEditorDefaults: payload,
    }),

  openEditItemEditor: (itemId) =>
    set({
      itemEditorOpen: true,
      editingItemId: itemId,
      itemEditorDefaults: undefined,
    }),

  closeItemEditor: () =>
    set({
      itemEditorOpen: false,
      editingItemId: undefined,
      itemEditorDefaults: undefined,
    }),

  openNewTaskEditor: () =>
    set({ taskEditorOpen: true, editingTaskId: undefined }),

  openEditTaskEditor: (taskId) =>
    set({ taskEditorOpen: true, editingTaskId: taskId }),

  closeTaskEditor: () =>
    set({ taskEditorOpen: false, editingTaskId: undefined }),

  // --- Tasks ---

  createTask: (input) => {
    const now = Date.now()
    const task: Task = {
      id: genId(),
      ...input,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    }
    const tasks = [...get().tasks, task]
    set({ tasks })
    saveTasks(tasks)
  },

  updateTask: (taskId, input) => {
    const oldTask = get().tasks.find((t) => t.id === taskId)
    const tasks = get().tasks.map((t) =>
      t.id === taskId ? { ...t, ...input, updatedAt: Date.now() } : t
    )
    // 任务标题变更时，同步更新所有关联事项的标题
    const titleChanged = oldTask && input.title !== oldTask.title
    const items = titleChanged
      ? get().items.map((i) =>
          i.taskId === taskId && i.title === oldTask!.title
            ? { ...i, title: input.title, updatedAt: Date.now() }
            : i
        )
      : get().items
    set({ tasks, items })
    saveTasks(tasks)
    if (titleChanged) saveItems(items)
  },

  deleteTask: (taskId) => {
    const tasks = get().tasks.filter((t) => t.id !== taskId)
    // 级联删除所有关联事项（含重复事项的全部实例）
    const items = get().items.filter((i) => i.taskId !== taskId)
    set({ tasks, items })
    saveTasks(tasks)
    saveItems(items)
  },

  archiveTask: (taskId) => {
    const tasks = get().tasks.map((t) =>
      t.id === taskId ? { ...t, status: 'archived' as const, updatedAt: Date.now() } : t
    )
    set({ tasks })
    saveTasks(tasks)
  },

  // --- Items ---

  createItem: (input) => {
    const now = Date.now()
    const item: Item = {
      id: genId(),
      ...input,
      taskId: input.taskId || UNCATEGORIZED_TASK_ID,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }
    const items = [...get().items, item]
    set({ items })
    saveItems(items)
  },

  updateItem: (itemId, input) => {
    const original = get().items.find((i) => i.id === itemId)
    const now = Date.now()

    // 重复事项：级联更新所有同规则（同 title + taskId）未完成的实例
    const effectiveTaskId = input.taskId || UNCATEGORIZED_TASK_ID
    const effectiveInput = { ...input, taskId: effectiveTaskId }

    if (original?.isRecurring && original.taskId) {
      const items = get().items.map((i) => {
        if (i.id === itemId) {
          return { ...i, ...effectiveInput, updatedAt: now }
        }
        if (
          i.isRecurring &&
          i.taskId === original.taskId &&
          i.title === original.title &&
          (i.status === 'pending' || i.status === 'overdue')
        ) {
          // 同步规则字段，保留各实例自己的日期和完成状态
          return {
            ...i,
            title: input.title,
            note: input.note,
            timeSlot: input.timeSlot,
            isRecurring: input.isRecurring,
            recurrenceType: input.recurrenceType,
            taskId: input.taskId,
            updatedAt: now,
          }
        }
        return i
      })
      set({ items })
      saveItems(items)
    } else {
      const items = get().items.map((i) =>
        i.id === itemId ? { ...i, ...effectiveInput, updatedAt: now } : i
      )
      set({ items })
      saveItems(items)
    }
  },

  deleteItem: (itemId) => {
    const items = get().items.filter((i) => i.id !== itemId)
    set({ items })
    saveItems(items)
  },

  deleteRecurringGroup: (itemId) => {
    const target = get().items.find((i) => i.id === itemId)
    if (!target) return
    const items = get().items.filter(
      (i) => !(i.isRecurring && i.title === target.title && i.taskId === target.taskId)
    )
    set({ items })
    saveItems(items)
  },

  completeItem: (itemId) => {
    const now = Date.now()
    const items = get().items.map((i) =>
      i.id === itemId
        ? { ...i, status: 'completed' as const, completedAt: now, updatedAt: now }
        : i
    )
    set({ items })
    saveItems(items)
  },

  uncompleteItem: (itemId) => {
    const items = get().items.map((i) =>
      i.id === itemId
        ? { ...i, status: 'pending' as const, completedAt: undefined, updatedAt: Date.now() }
        : i
    )
    set({ items })
    saveItems(items)
  },

  postponeItemToTomorrow: (itemId) => {
    const item = get().items.find((i) => i.id === itemId)
    if (!item) return
    const tomorrow = getTomorrow(item.date)
    const items = get().items.map((i) =>
      i.id === itemId
        ? {
            ...i,
            date: tomorrow,
            status: 'pending' as const,
            originalDate: i.originalDate ?? i.date,
            updatedAt: Date.now(),
          }
        : i
    )
    set({ items })
    saveItems(items)
  },

  postponeItemToDate: (itemId, date) => {
    const item = get().items.find((i) => i.id === itemId)
    if (!item) return
    const items = get().items.map((i) =>
      i.id === itemId
        ? {
            ...i,
            date,
            status: 'pending' as const,
            originalDate: i.originalDate ?? i.date,
            updatedAt: Date.now(),
          }
        : i
    )
    set({ items })
    saveItems(items)
  },

  skipItem: (itemId) => {
    const items = get().items.map((i) =>
      i.id === itemId
        ? { ...i, status: 'skipped' as const, updatedAt: Date.now() }
        : i
    )
    set({ items })
    saveItems(items)
  },

  refreshOverdueItems: () => {
    const today = getToday()
    const items = get().items.map((i) =>
      i.date < today && i.status === 'pending'
        ? { ...i, status: 'overdue' as const, updatedAt: Date.now() }
        : i
    )
    // 清理因 bug 产生的重复重复事项实例：每个 (title, taskId, date) 只保留一条
    const seen = new Set<string>()
    const deduped = items.filter((i) => {
      if (!i.isRecurring) return true
      const key = `${i.title}::${i.taskId ?? ''}::${i.date}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    // 生成今日循环事项
    const newRecurring = generateRecurringItems(deduped)
    const finalItems = [...deduped, ...newRecurring]
    set({ items: finalItems })
    saveItems(finalItems)
  },

  initStore: () => {
    const tasks = loadTasks()
    const items = loadItems()
    // 确保"无分类"任务始终存在
    const hasUncategorized = tasks.some((t) => t.id === UNCATEGORIZED_TASK_ID)
    const finalTasks = hasUncategorized ? tasks : [
      {
        id: UNCATEGORIZED_TASK_ID,
        title: '无分类',
        category: '其他',
        isImportant: false,
        status: 'active' as const,
        createdAt: 0,
        updatedAt: 0,
      },
      ...tasks,
    ]
    if (!hasUncategorized) saveTasks(finalTasks)
    set({ tasks: finalTasks, items })
  },
}))
