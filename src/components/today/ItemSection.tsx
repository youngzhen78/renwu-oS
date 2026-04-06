import type { Item } from '@/types'
import SectionTitle from '@/components/common/SectionTitle'
import ItemRow from './ItemRow'

interface ItemSectionProps {
  title: string
  items: Item[]
  showDate?: boolean
}

export default function ItemSection({ title, items, showDate }: ItemSectionProps) {
  if (items.length === 0) return null

  return (
    <div>
      <SectionTitle title={title} count={items.length} />
      <div className="divide-y divide-gray-50">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} showDate={showDate} />
        ))}
      </div>
    </div>
  )
}
