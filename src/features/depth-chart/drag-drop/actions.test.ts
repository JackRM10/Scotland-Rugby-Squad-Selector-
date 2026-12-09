import { describe, expect, it } from 'vitest'
import { chartReducer, emptyChart, selectCounts, selectLane } from '../state'
import { dropAction } from './actions'

const ids = ['a', 'b', 'c']
const lane = { kind: 'lane', positionId: 1, grade: 'A' }
function apply(chart: typeof emptyChart, playerId: string, target: unknown) {
  const action = dropAction(chart, playerId, target, ids)
  return action ? chartReducer(chart, action) : chart
}
describe('drop commands through the chart reducer', () => {
  it('assigns a pool player into an empty lane', () => {
    const chart = apply(emptyChart, 'a', lane)
    expect(selectLane(chart, 1, 'A')).toEqual(['a'])
    expect(selectCounts(chart, [1]).A).toBe(1)
  })
  it('moves between positions and grades without duplicating a player', () => {
    const chart = apply(apply(emptyChart, 'a', lane), 'a', { kind: 'lane', positionId: 15, grade: 'UP' })
    expect(Object.keys(chart.placements)).toEqual(['a'])
    expect(selectLane(chart, 1, 'A')).toEqual([])
    expect(selectCounts(chart, [1]).A).toBe(0)
    expect(selectLane(chart, 15, 'UP')).toEqual(['a'])
  })
  it('inserts above a target and appends, in both reorder directions', () => {
    const initial = ids.reduce((chart, id) => apply(chart, id, lane), emptyChart)
    const up = apply(initial, 'c', { ...lane, beforeId: 'a' })
    expect(selectLane(up, 1, 'A')).toEqual(['c', 'a', 'b'])
    const down = apply(up, 'c', { ...lane, beforeId: 'b' })
    expect(selectLane(down, 1, 'A')).toEqual(['a', 'c', 'b'])
    expect(selectLane(apply(down, 'a', lane), 1, 'A')).toEqual(['c', 'b', 'a'])
    expect(selectLane(initial, 1, 'A')).toEqual(['a', 'b', 'c'])
  })
  it('inserts into a populated destination and removes via the pool', () => {
    let chart = apply(apply(emptyChart, 'a', lane), 'b', { ...lane, grade: 'S' })
    chart = apply(chart, 'b', { ...lane, beforeId: 'a' })
    expect(selectLane(chart, 1, 'A')).toEqual(['b', 'a'])
    chart = apply(chart, 'b', { kind: 'pool' })
    expect(chart.placements.b).toBeUndefined()
    expect(chart.placements.a.order).toBe(0)
  })
  it('ignores cancellation, invalid targets, stale cards and unknown players', () => {
    const chart = apply(emptyChart, 'a', lane)
    for (const target of [null, undefined, {}, { kind: 'lane', positionId: 99, grade: 'A' }, { ...lane, grade: 'X' }, { ...lane, beforeId: 'missing' }, { ...lane, beforeId: 'a' }]) {
      expect(apply(chart, 'a', target)).toBe(chart)
    }
    expect(apply(chart, 'missing', lane)).toBe(chart)
    expect(apply(emptyChart, 'a', { kind: 'pool' })).toBe(emptyChart)
  })
})
