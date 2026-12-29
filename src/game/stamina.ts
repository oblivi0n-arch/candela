import type { GameState } from './state'

export function spendStamina(state: GameState, amount: number): boolean {
    if (!Number.isFinite(amount) || amount < 0 || state.stamina < amount) return false
    state.stamina -= amount
    return true
}
