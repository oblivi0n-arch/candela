import { PLAYER } from './balance'
import type { GameState } from './state'
import { tryMove } from './move'
import { endTurn } from './turn'

// Everything the player can do, no matter if it came from a key or a button.
export type Action = 'up' | 'down' | 'left' | 'right' | 'rest'

// Performs one player action and ends the turn if it counted.
// Returns true if a turn was used.
export function performAction(state: GameState, action: Action): boolean {
    if (state.won) return false

    const acted = applyAction(state, action)
    if (acted) endTurn(state)
    return acted
}

export function spendStamina(state: GameState, amount: number): boolean {
    if (!Number.isFinite(amount) || amount < 0 || state.stamina < amount) return false
    state.stamina -= amount
    return true
}

function applyAction(state: GameState, action: Action): boolean {
    switch (action) {
        case 'up':
            return tryMove(state, 0, -1)
        case 'down':
            return tryMove(state, 0, +1)
        case 'left':
            return tryMove(state, -1, 0)
        case 'right':
            return tryMove(state, +1, 0)
        case 'rest':
            state.stamina = Math.min(PLAYER.maxStamina, state.stamina + PLAYER.restGain)
            return true
    }
}
