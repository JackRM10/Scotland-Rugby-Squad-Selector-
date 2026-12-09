import { useDndContext, useDroppable } from '@dnd-kit/core'
import type { ReactNode } from 'react'
import type { Grade, PositionId } from '../../../domain/rugby'

type Destination = { kind: 'pool' } | { kind: 'lane'; positionId: PositionId; grade: Grade }
export function DropZone({ id, destination, label, children, className = '' }: {
  id: string; destination: Destination; label: string; children: ReactNode; className?: string
}) {
  const { active, over } = useDndContext()
  const { setNodeRef, isOver } = useDroppable({ id, data: destination })
  const overData = over?.data.current
  const laneOver = destination.kind === 'lane' && overData?.positionId === destination.positionId && overData?.grade === destination.grade
  return <section ref={setNodeRef} aria-label={label} className={`${className} transition ${active ? 'outline outline-1 outline-dashed outline-blue-300' : ''} ${isOver || laneOver ? 'ring-2 ring-blue-500 bg-blue-50!' : ''}`}>
    {children}
  </section>
}
