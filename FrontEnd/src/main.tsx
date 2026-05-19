
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Authentication/ShareContext.tsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
