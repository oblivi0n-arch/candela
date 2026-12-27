import type { Action } from '../game/action'
import { createActionButton } from './action-button'

const ARROWS: { action: Action; label: string; name: string }[] = [
    { action: 'up', label: '↑', name: 'Move up' },
    { action: 'left', label: '←', name: 'Move left' },
    { action: 'down', label: '↓', name: 'Move down' },
    { action: 'right', label: '→', name: 'Move right' },
]

export type Controls = {
    element: HTMLElement
    flash: (action: Action) => void
}

// Builds the on-screen controls. They only report what was pressed;
// what the action does is decided by the caller.
export function createControls(onAction: (action: Action) => void): Controls {
    const arrows = document.createElement('div')
    arrows.className = 'arrows'
    const buttons = new Map<Action, HTMLButtonElement>()

    for (const { action, label, name } of ARROWS) {
        const button = createActionButton({ label, name, onPress: () => onAction(action) })
        button.style.gridArea = action
        arrows.append(button)
        buttons.set(action, button)
    }

    const rest = createActionButton({ label: 'R', name: 'Rest', onPress: () => onAction('rest') })
    buttons.set('rest', rest)

    const element = document.createElement('div')
    element.className = 'controls'
    element.append(arrows, rest)

    // Lights a button up for a moment, e.g. when its key was pressed.
    function flash(action: Action): void {
        buttons.get(action)?.animate(
            [{ color: 'var(--color-gold)', borderColor: 'var(--color-gold)', offset: 0 }],
            { duration: 200, easing: 'ease-in' },
        )
    }

    return { element, flash }
}
