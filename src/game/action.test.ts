import { expect, test } from 'vitest'
import { performAction } from './action'
import { parseMap } from './map'
import { createInitialState } from './state'

test('resting uses a turn without moving', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    expect(performAction(state, 'rest')).toBe(true)
    expect(state.player).toEqual({ x: 1, y: 1 })
    expect(state.turn).toBe(1)
})
