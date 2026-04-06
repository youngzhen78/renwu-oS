import type { Task, Item } from '@/types'

const TASKS_KEY = 'execution_os_tasks'
const ITEMS_KEY = 'execution_os_items'

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(TASKS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function loadItems(): Item[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(ITEMS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveItems(items: Item[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items))
}
