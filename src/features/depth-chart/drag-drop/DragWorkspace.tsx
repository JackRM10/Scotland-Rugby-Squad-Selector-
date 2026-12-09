import { useState } from 'react'
import type { Dispatch, ReactNode } from 'react'
import { DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor, pointerWithin, rectIntersection, useSensor, useSensors } from '@dnd-kit/core'
import type { CollisionDetection } from '@dnd-kit/core'
import { players } from '../../../data/players'
import { PlayerIdentity } from '../../player-pool/PlayerIdentity'
import type { ChartAction, DepthChart } from '../state'
import { dropAction } from './actions'

const catalogueIds = players.map((player) => player.id)
// Pointer drops must be inside a target. Do not snap invalid drops to the nearest lane.
const collisions: CollisionDetection = (args) => {
  const hits = args.pointerCoordinates ? pointerWithin(args) : rectIntersection(args)
  return hits.sort((a, b) => {
    const priority = (id: typeof a.id) => args.droppableContainers.find((container) => container.id === id)?.data.current?.beforeId ? 1 : 0
    return priority(b.id) - priority(a.id)
  })
}

export function DragWorkspace({ chart, dispatch, children }: { chart: DepthChart; dispatch: Dispatch<ChartAction>; children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor),
  )
  const player = players.find((p) => p.id === activeId)
  return <DndContext sensors={sensors} collisionDetection={collisions}
    onDragStart={({ active }) => { setActiveId(String(active.data.current?.playerId)); setMessage('') }}
    onDragCancel={() => { setActiveId(null); setMessage('Drag cancelled. Chart unchanged.') }}
    onDragEnd={({ active, over }) => {
      const action = dropAction(chart, String(active.data.current?.playerId), over?.data.current, catalogueIds)
      if (action) {
        dispatch(action)
        setMessage(action.type === 'remove' ? 'Player returned to the available pool.' : 'Player placement updated.')
      } else setMessage('No placement change.')
      setActiveId(null)
    }}
    accessibility={{ screenReaderInstructions: { draggable: 'To drag a player, press Space on the drag handle. Use arrow keys to move, Space to drop, or Escape to cancel. You can also use the Assign, Move and rank arrow controls.' } }}>
    {children}
    {activeId && <style>{'body, body * { cursor: grabbing !important; }'}</style>}
    <p role="status" className="sr-only">{message}</p>
    <DragOverlay dropAnimation={null}>{player && <div className="w-64 rounded-xl border-2 border-blue-500 bg-white p-4 shadow-xl"><PlayerIdentity player={player} /><p className="mt-2 text-xs text-blue-800">Drop into a grade, before a card, or return to pool</p></div>}</DragOverlay>
  </DndContext>
}
