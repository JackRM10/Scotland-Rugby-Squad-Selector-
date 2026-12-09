import { useDraggable, useDroppable } from '@dnd-kit/core'
import type { ReactNode, SyntheticEvent } from 'react'
import type { Player } from '../../../domain/rugby'
import type { Placement } from '../state'

function isDragSurface(event: SyntheticEvent<HTMLElement>) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return false
  const control = event.target.closest('button, a, input, select, textarea, label, form, summary, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="textbox"], [role="combobox"], [role="slider"], [role="spinbutton"], [role="menuitem"], [tabindex], [data-no-drag]')
  return !control || control.hasAttribute('data-drag-handle')
}

export function DragPlayer({ player, placement, children, className }: {
  player: Player; placement?: Placement; children: ReactNode; className: string
}) {
  const id = `${placement ? 'ranked' : 'pool'}:${player.id}`
  const { setNodeRef, setActivatorNodeRef, listeners, attributes, isDragging } = useDraggable({ id, data: { playerId: player.id } })
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `before:${id}`, disabled: !placement,
    data: placement ? { kind: 'lane', positionId: placement.positionId, grade: placement.grade, beforeId: player.id } : undefined,
  })
  return <li ref={(node) => { setNodeRef(node); setDropRef(node) }}
    onMouseDown={(event) => {
      if (event.button === 0 && isDragSurface(event)) listeners?.onMouseDown?.(event)
    }}
    onTouchStart={(event) => {
      if (isDragSurface(event)) listeners?.onTouchStart?.(event)
    }}
    className={`${className} relative cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-35 cursor-grabbing' : ''} ${isOver && !isDragging ? 'border-t-4 border-t-blue-500!' : ''}`}>
    {isOver && !isDragging && <p className="mb-2 text-xs font-semibold text-blue-800">Insert before {player.name}</p>}
    <button ref={setActivatorNodeRef} {...attributes} onKeyDown={(event) => listeners?.onKeyDown?.(event)} data-drag-handle type="button" aria-label={`Drag ${player.name}`} className="control mb-2 min-h-9 px-2 py-1 text-xs cursor-grab active:cursor-grabbing">⠿ Drag</button>
    {children}
  </li>
}
