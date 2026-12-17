import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource-variable/inter/wght.css'
import '../styles.css'
import './orders.css'
import { OrderLanding } from './OrderLanding'

createRoot(document.getElementById('root')!).render(<StrictMode><OrderLanding /></StrictMode>)
