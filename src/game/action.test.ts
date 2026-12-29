import { expect, test } from 'vitest'
import { performAction, spendStamina } from './action'
import { parseMap } from './map'
import { createInitialState } from './state'

test('resting uses a turn without moving', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    expect(performAction(state, 'rest')).toBe(true)
    expect(state.player).toEqual({ x: 1, y: 1 })
    expect(state.turn).toBe(1)
})

test('rest restores stamina without healing', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 2
    state.hp = 3

    performAction(state, 'rest')

    expect(state.stamina).toBe(4)
    expect(state.hp).toBe(3)
})

test('rest does not restore stamina above the maximum', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 4

    performAction(state, 'rest')

    expect(state.stamina).toBe(5)
})

test('spendStamina spends only when the player has enough', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 4

    expect(spendStamina(state, 2)).toBe(true)
    expect(state.stamina).toBe(2)

    expect(spendStamina(state, 3)).toBe(false)
    expect(state.stamina).toBe(2)
})

test('attacking uses a turn and removes an enemy after two hits', () => {
    const state = createInitialState(parseMap('#####\n#@K>#\n#####'))

    expect(performAction(state, 'right')).toBe(true)
    expect(state.player).toEqual({ x: 1, y: 1 })
    expect(state.enemies[0].hp).toBe(1)
    expect(state.stamina).toBe(3)
    expect(state.turn).toBe(1)

    expect(performAction(state, 'right')).toBe(true)
    expect(state.player).toEqual({ x: 1, y: 1 })
    expect(state.enemies).toHaveLength(0)
    expect(state.stamina).toBe(1)
    expect(state.turn).toBe(2)
})

test('cannot attack without enough stamina', () => {
    const state = createInitialState(parseMap('#####\n#@K>#\n#####'))
    state.stamina = 1

    expect(performAction(state, 'right')).toBe(false)
    expect(state.player).toEqual({ x: 1, y: 1 })
    expect(state.enemies[0].hp).toBe(2)
    expect(state.stamina).toBe(1)
    expect(state.turn).toBe(0)
})
