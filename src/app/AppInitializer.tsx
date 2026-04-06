'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useEveningReviewStore } from '@/store/useEveningReviewStore'

// 在 layout 根节点初始化数据，只执行一次
export default function AppInitializer() {
  const { initStore, refreshOverdueItems, items } = useAppStore()
  const { checkForEveningReview } = useEveningReviewStore()

  useEffect(() => {
    initStore()
    refreshOverdueItems()
  }, [])

  // 检查晚间回顾
  useEffect(() => {
    if (items.length > 0) {
      checkForEveningReview(items)
    }
  }, [items, checkForEveningReview])

  // 定时检查（每小时检查一次）
  useEffect(() => {
    const interval = setInterval(() => {
      if (items.length > 0) {
        checkForEveningReview(items)
      }
    }, 60 * 60 * 1000) // 每小时

    return () => clearInterval(interval)
  }, [items, checkForEveningReview])

  return null
}
