import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Rotas} from './rotas/Rotas'
import './global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Rotas />
  </StrictMode>,
)
