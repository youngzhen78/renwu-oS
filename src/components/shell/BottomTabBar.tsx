'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, ListTodo } from 'lucide-react'

const tabs = [
  { href: '/', label: '今天', icon: CalendarDays },
  { href: '/tasks', label: '任务', icon: ListTodo },
]

export default function BottomTabBar() {
  const pathname = usePathname()

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 bg-white border-t border-gray-100"
      style={{ width: '100%', maxWidth: 390 }}
    >
      {/* iOS 安全区域 */}
      <div className="flex items-center justify-around px-4 pt-2 pb-safe"
        style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
      >
        {tabs.map(({ href, label, icon: Icon }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-6 py-1 transition-opacity"
            >
              <Icon
                size={24}
                strokeWidth={isActive ? 2.2 : 1.6}
                className={isActive ? 'text-[#378ADD]' : 'text-gray-400'}
              />
              <span
                className={`text-[11px] font-medium ${
                  isActive ? 'text-[#378ADD]' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
