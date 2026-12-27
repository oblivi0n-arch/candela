import { ENEMIES, PLAYER, type EnemyKind } from './balance'
import type { GameMap, Position } from './map'

export type Enemy = Position & {
    kind: EnemyKind
    hp: number
}

// Everything the game needs to remember between frames.
export type GameState = {
    map: GameMap
    player: Position
    hp: number
    stamina: number
    enemies: Enemy[]
    turn: number
    won: boolean
    lost: boolean
    hasKey: boolean
}

export function createInitialState(map: GameMap): GameState {
    return {
        map,
        player: { ...map.start }, // a copy, so moving the player never touches the map
        hp: PLAYER.maxHp,
        stamina: PLAYER.maxStamina,
        enemies: map.enemies.map((position) => createEnemy('knight', position)),
        turn: 0,
        won: false,
        lost: false,
        hasKey: map.key === undefined,
    }
}

function createEnemy(kind: EnemyKind, position: Position): Enemy {
    return { ...position, kind, hp: ENEMIES[kind].hp }
}
