import { grades, positions } from '../../../domain/rugby'
import type { PlayerId } from '../../../domain/rugby'
import { selectLane } from '../state'
import type { ChartAction, DepthChart } from '../state'

/** Translate a UI destination into an existing reducer command; never mutate on hover. */
export function dropAction(chart: DepthChart, playerId: PlayerId, target: unknown, catalogueIds: readonly PlayerId[]): ChartAction | null {
  if (!catalogueIds.includes(playerId) || !target || typeof target !== 'object') return null
  if ('kind' in target && target.kind === 'pool') {
    return chart.placements[playerId] ? { type: 'remove', playerId } : null
  }
  if (!('kind' in target) || target.kind !== 'lane' || !('positionId' in target) || !('grade' in target)) return null
  const position = positions.find((p) => p.id === target.positionId)
  const grade = grades.find((g) => g.id === target.grade)
  if (!position || !grade) return null
  const lane = selectLane(chart, position.id, grade.id).filter((id) => id !== playerId)
  let index = lane.length
  if ('beforeId' in target && target.beforeId !== undefined) {
    if (target.beforeId === playerId) return null
    index = lane.indexOf(String(target.beforeId))
    if (index < 0) return null
  }
  return { type: 'place', playerId, positionId: position.id, grade: grade.id, index }
}
