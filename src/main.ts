import './style.css'
import { createInitialState } from './game/state'
import { setupCanvas, render } from './render/render'
import { applyThemeToPage, CELL } from './render/theme'
import { performAction, type Action } from './game/action'
import { parseMap, transposeMap } from './game/map'
import level1 from './levels/level-1.txt?raw'
import { createControls } from './ui/controls'
import { createPlayerHud } from './ui/player-hud'

const canvas = document.querySelector<HTMLCanvasElement>('#game')
if (!canvas) throw new Error('Canvas #game not found')

applyThemeToPage()

const parsedMap = parseMap(level1, 2)
const map =
    parsedMap.cols * CELL > window.innerWidth && parsedMap.rows < parsedMap.cols
        ? transposeMap(parsedMap)
        : parsedMap
const state = createInitialState(map)
const hud = createPlayerHud()
canvas.before(hud.element)
hud.update(state.hp, state.stamina)
const ctx = setupCanvas(canvas, state)
render(ctx, state)

const KEY_ACTIONS: Record<string, Action | undefined> = {
    ArrowUp: 'up',
    KeyW: 'up',
    ArrowDown: 'down',
    KeyS: 'down',
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    KeyR: 'rest',
}

// The single entry point for player input: keys now, buttons next.
function handleAction(action: Action): void {
    console.log(state.stamina)
    if (performAction(state, action)) console.log('turn', state.turn)
    hud.update(state.hp, state.stamina)
    render(ctx, state)
}

const controls = createControls(handleAction)
document.body.append(controls.element)
window.addEventListener('keydown', (event) => {
    const action = KEY_ACTIONS[event.code]
    if (!action) return // not a game key: let the browser handle it
    if (event.ctrlKey || event.metaKey) return // e.g. Cmd+R: let the browser reload

    event.preventDefault()
    controls.flash(action)
    handleAction(action)
})
