import type { GameState } from './state'
import { PLAYER } from './balance'

export function spendStamina(state: GameState, amount: number): boolean {
    if (!Number.isFinite(amount) || amount < 0 || state.stamina < amount) return false
    state.stamina -= amount
    return true
}

export function restoreStamina(state: GameState, amount: number): boolean {
    if (state.stamina >= PLAYER.maxStamina) return false
    state.stamina = Math.min(PLAYER.maxStamina, state.stamina + amount)
    return true
}
