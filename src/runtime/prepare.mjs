// Copy the classic script so navigation also works under file://.
import { copyFileSync, mkdirSync } from 'node:fs'
mkdirSync('public/assets/js', { recursive: true })
copyFileSync(new URL('./app.js', import.meta.url), 'public/assets/js/app.js')
