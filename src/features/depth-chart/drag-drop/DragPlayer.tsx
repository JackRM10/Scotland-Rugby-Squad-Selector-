import { useDraggable, useDroppable } from '@dnd-kit/core'
import type { ReactNode } from 'react'
import type { Player } from '../../../domain/rugby'
import type { Placement } from '../state'

export function DragPlayer({ player, placement, children, className }: {
  player: Player; placement?: Placement; children: ReactNode; className: string
}) {
  const id = `${placement ? 'ranked' : 'pool'}:${player.id}`
  const { setNodeRef, setActivatorNodeRef, listeners, attributes, isDragging } = useDraggable({ id, data: { playerId: player.id } })
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `before:${id}`, disabled: !placement,
    data: placement ? { kind: 'lane', positionId: placement.positionId, grade: placement.grade, beforeId: player.id } : undefined,
  })
  return <li ref={(node) => { setNodeRef(node); setDropRef(node) }} className={`${className} relative ${isDragging ? 'opacity-35' : ''} ${isOver && !isDragging ? 'border-t-4 border-t-blue-500!' : ''}`}>
    {isOver && !isDragging && <p className="mb-2 text-xs font-semibold text-blue-800">Insert before {player.name}</p>}
    <button ref={setActivatorNodeRef} {...listeners} {...attributes} type="button" aria-label={`Drag ${player.name}`} className="control mb-2 min-h-9 touch-none px-2 py-1 text-xs cursor-grab active:cursor-grabbing">⠿ Drag</button>
    {children}
  </li>
}
