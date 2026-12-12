import { night } from './themes.js'

// A document navigation resets the renderer, its listeners and its stylesheet.
if (night) import('../themes/night-shift/main.js')
else import('./main.js')
