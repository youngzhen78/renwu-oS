import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Item } from '@/types'
import { getToday } from '@/lib/date'

interface EveningReviewState {
  isReviewOpen: boolean
  pendingReviewItems: Item[]
  lastReviewDate: string | null

  // 操作
  openReview: (items: Item[]) => void
  closeReview: () => void
  postponeSelected: (itemIds: string[], toDate: string) => void
  skipSelected: (itemIds: string[]) => void
  markAsReviewed: () => void
  checkForEveningReview: (allItems: Item[]) => void
}

export const useEveningReviewStore = create<EveningReviewState>()(
  persist(
    (set, get) => ({
      isReviewOpen: false,
      pendingReviewItems: [],
      lastReviewDate: null,

      openReview: (items) => set({ isReviewOpen: true, pendingReviewItems: items }),
      closeReview: () => set({ isReviewOpen: false, pendingReviewItems: [] }),

      postponeSelected: (itemIds, toDate) => {
        // 批量延期事项逻辑
        // 需要与 useAppStore 集成
        // 这个函数将在 EveningReviewModal 中实现，直接调用 useAppStore 的 postponeItemToDate
      },

      skipSelected: (itemIds) => {
        // 批量跳过事项逻辑
        // 这个函数将在 EveningReviewModal 中实现，直接调用 useAppStore 的 skipItem
      },

      markAsReviewed: () => {
        const today = getToday()
        set({ lastReviewDate: today })
      },

      checkForEveningReview: (allItems) => {
        const now = new Date()
        const today = getToday()
        const { lastReviewDate, isReviewOpen } = get()

        // 如果已经过了21:30且今天未回顾，并且回顾模态框未打开
        if (now.getHours() >= 21 && now.getMinutes() >= 30 &&
            lastReviewDate !== today && !isReviewOpen) {

          // 获取今天未完成的事项
          const unfinishedItems = allItems.filter(item =>
            item.date === today &&
            (item.status === 'pending' || item.status === 'overdue')
          )

          if (unfinishedItems.length > 0) {
            get().openReview(unfinishedItems)
          }
        }
      }
    }),
    { name: 'evening-review-storage' }
  )
)