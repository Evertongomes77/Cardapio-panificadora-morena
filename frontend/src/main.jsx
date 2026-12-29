import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Rotas from './routes/route.jsx'
import { GlobalStyles } from './styles/globalStyles.js'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GlobalStyles />
      <Rotas />
    </BrowserRouter>
  </StrictMode>,
)
