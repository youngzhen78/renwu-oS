'use client'

import React from 'react'
import BottomTabBar from './BottomTabBar'

interface MobileShellProps {
  children: React.ReactNode
}

export default function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center">
      <div
        className="relative bg-white flex flex-col"
        style={{
          width: '100%',
          maxWidth: 390,
          minHeight: '100dvh',
        }}
      >
        {/* 主内容区，底部留出 TabBar 高度 */}
        <main className="flex-1 flex flex-col overflow-hidden pb-[68px]">
          {children}
        </main>

        {/* 固定底部导航 */}
        <BottomTabBar />
      </div>
    </div>
  )
}
