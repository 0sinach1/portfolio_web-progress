import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/young-serif/400.css'
import '@fontsource-variable/alegreya/wght.css'
import '@fontsource-variable/alegreya/wght-italic.css'
import '@fontsource/caveat/500.css'
import './styles/base.css'
import './styles/pages.css'
import './styles/effects.css'
import { installPaper } from './lib/paper'
import App from './App'

installPaper()
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
