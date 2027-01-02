import { expect, test } from 'vitest'
import { parseMap } from './map'
import { createInitialState } from './state'
import { spendStamina } from './stamina'

test('spendStamina spends only when the player has enough', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 4

    expect(spendStamina(state, 2)).toBe(true)
    expect(state.stamina).toBe(2)

    expect(spendStamina(state, 3)).toBe(false)
    expect(state.stamina).toBe(2)
})
