import { PLAYER } from '../game/balance'

type Meter = {
    element: HTMLElement
    setValue(value: number): void
}

export type PlayerHud = {
    element: HTMLElement
    update(hp: number, stamina: number): void
}

function createMeter(labelText: string, max: number): Meter {
    const element = document.createElement('div')
    element.className = 'hud-meter'

    const label = document.createElement('span')
    label.className = 'hud-label'
    label.textContent = labelText

    const bar = document.createElement('div')
    bar.className = 'hud-bar'
    bar.setAttribute('role', 'meter')
    bar.setAttribute('aria-label', labelText)
    bar.setAttribute('aria-valuemin', '0')
    bar.setAttribute('aria-valuemax', String(max))

    const segments = Array.from({ length: max }, () => {
        const segment = document.createElement('span')
        segment.className = 'hud-segment'
        segment.setAttribute('aria-hidden', 'true')
        bar.append(segment)
        return segment
    })

    element.append(label, bar)

    return {
        element,
        setValue(value) {
            const current = Math.max(0, Math.min(max, value))
            bar.setAttribute('aria-valuenow', String(current))
            segments.forEach((segment, index) => {
                segment.classList.toggle('is-filled', index < current)
            })
        },
    }
}

export function createPlayerHud(): PlayerHud {
    const health = createMeter('zdrowie', PLAYER.maxHp)
    const stamina = createMeter('stamina', PLAYER.maxStamina)
    const element = document.createElement('div')
    element.className = 'player-hud'
    element.setAttribute('role', 'group')
    element.setAttribute('aria-label', 'Status gracza')
    element.append(health.element, stamina.element)

    return {
        element,
        update(hp, currentStamina) {
            health.setValue(hp)
            stamina.setValue(currentStamina)
        },
    }
}
