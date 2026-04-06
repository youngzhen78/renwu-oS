import type { Metadata, Viewport } from 'next'
import './globals.css'
import MobileShell from '@/components/shell/MobileShell'
import AppInitializer from './AppInitializer'
import ItemEditorModal from '@/components/editor/ItemEditorModal'
import TaskEditorModal from '@/components/editor/TaskEditorModal'
import EveningReviewModal from '@/components/today/EveningReviewModal'

export const metadata: Metadata = {
  title: 'Execution OS',
  description: '个人执行系统',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Execution OS',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <AppInitializer />
        <MobileShell>
          {children}
        </MobileShell>
        {/* 全局编辑器 Modal，挂在最外层 */}
        <ItemEditorModal />
        <TaskEditorModal />
        <EveningReviewModal />
      </body>
    </html>
  )
}
