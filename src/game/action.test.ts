import { expect, test } from 'vitest'
import { performAction } from './action'
import { parseMap } from './map'
import { createInitialState } from './state'

test('resting uses a turn without moving', () => {
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 2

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

test('resting at full stamina does not use a turn', () => {
    // 1. situation: a new game starts with full stamina
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))

    // 2. action + 3. expected result
    expect(performAction(state, 'rest')).toBe(false)
    expect(state.stamina).toBe(5)
    expect(state.turn).toBe(0)
})

test('resting works when stamina is almost empty', () => {
    // 1. situation: the player has almost no stamina left
    const state = createInitialState(parseMap('#####\n#@.>#\n#####'))
    state.stamina = 1

    // 2. action + 3. expected result
    expect(performAction(state, 'rest')).toBe(true)
    expect(state.stamina).toBe(3)
    expect(state.turn).toBe(1)
})
