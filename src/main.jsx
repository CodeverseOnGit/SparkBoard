import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SparkBoard from './SparkBoard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SparkBoard />
  </StrictMode>,
)
