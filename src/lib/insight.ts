import type { Item } from '@/types'

export function generateDailyInsight(items: Item[]): string {
  const activeItems = items.filter(
    (i) => i.status !== 'completed' && i.status !== 'skipped'
  )
  const overdueCount = activeItems.filter((i) => i.status === 'overdue').length
  const focusCount = activeItems.filter((i) => i.isFocus).length

  if (items.length > 0 && activeItems.length === 0) {
    return '今天的事都完了，好好休息。'
  }

  if (activeItems.length === 0) {
    return '今天还没有安排，可以先想想要做什么。'
  }

  if (overdueCount > 0) {
    return '先把积压的事清掉，今天会轻松很多。'
  }

  if (focusCount >= 2) {
    return '今天重点明确，专注推进关键事项。'
  }

  if (activeItems.length >= 7) {
    return '今天事项不少，先做最重要的一件。'
  }

  return '稳步推进今天的安排就很好。'
}
