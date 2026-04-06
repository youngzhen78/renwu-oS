interface EmptyStateProps {
  message: string
}

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-6">
      <p className="text-sm text-gray-300 text-center">{message}</p>
    </div>
  )
}
