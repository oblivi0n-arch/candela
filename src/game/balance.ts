// Every number that decides how hard the game is.

export const PLAYER = {
    maxHp: 5,
    maxStamina: 5,
    damage: 1,
    attackCost: 2, // stamina used by one attack
    restGain: 2, // stamina restored by one rest
} as const

export type EnemyKind = 'knight'

export const ENEMIES: Record<EnemyKind, { hp: number; damage: number }> = {
    knight: { hp: 2, damage: 1 },
}
