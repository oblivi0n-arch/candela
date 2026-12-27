import type { Action } from '../game/action'
import { createActionButton } from './action-button'

const ARROWS: { action: Action; label: string; name: string }[] = [
    { action: 'up', label: '↑', name: 'Move up' },
    { action: 'left', label: '←', name: 'Move left' },
    { action: 'down', label: '↓', name: 'Move down' },
    { action: 'right', label: '→', name: 'Move right' },
]

// Builds the on-screen controls. They only report what was pressed;
// what the action does is decided by the caller.
export function createControls(onAction: (action: Action) => void): HTMLElement {
    const arrows = document.createElement('div')
    arrows.className = 'arrows'

    for (const { action, label, name } of ARROWS) {
        const button = createActionButton({ label, name, onPress: () => onAction(action) })
        button.style.gridArea = action
        arrows.append(button)
    }

    return arrows
}
