import { expect, test } from 'vitest'
import { parseMap } from './map'
import { createInitialState } from './state'

test('starts with full health, full stamina and a healthy knight', () => {
    const state = createInitialState(parseMap('######\n#@.K>#\n######'))

    expect(state.hp).toBe(5)
    expect(state.stamina).toBe(5)
    expect(state.lost).toBe(false)
    expect(state.enemies).toEqual([{ x: 3, y: 1, kind: 'knight', hp: 2 }])
})
