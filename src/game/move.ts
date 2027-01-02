import type { GameState } from './state'
import { isWall } from './map'
import { PLAYER } from './balance'
import { spendStamina } from './stamina'

// Moves the player by (dx, dy), or attacks an enemy in the target cell.
// Returns true if the action used a turn.
export function tryMove(state: GameState, dx: number, dy: number): boolean {
    if (state.won) return false

    const x = state.player.x + dx
    const y = state.player.y + dy
    if (isWall(state.map, x, y)) return false
    const enemy = state.enemies.find((enemy) => enemy.x === x && enemy.y === y)
    if (enemy) {
        if (!spendStamina(state, PLAYER.attackCost)) return false
        enemy.hp -= PLAYER.damage
        if (enemy.hp <= 0) {
            state.enemies = state.enemies.filter((current) => current !== enemy)
        }
        return true
    }
    if (x === state.map.end.x && y === state.map.end.y && !state.hasKey) return false
    state.player = { x, y }
    if (!state.hasKey && state.map.key && x === state.map.key.x && y === state.map.key.y) {
        state.hasKey = true
    }
    if (x === state.map.end.x && y === state.map.end.y && state.hasKey) {
        state.won = true
    }
    return true
}
