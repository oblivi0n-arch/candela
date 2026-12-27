type ActionButtonOptions = {
    label: string // what the player sees
    name: string // what a screen reader says
    onPress: () => void
}

// One look and behavior shared by every action button in the game.
export function createActionButton({ label, name, onPress }: ActionButtonOptions): HTMLButtonElement {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'action-button'
    button.textContent = label
    button.setAttribute('aria-label', name)
    button.addEventListener('click', onPress)
    return button
}
