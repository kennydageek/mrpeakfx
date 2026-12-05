import { StrictMode, useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import OpeningLoader from './OpeningLoader.jsx'

function Site() {
  const [opening, setOpening] = useState(() => window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
  const completeOpening = useCallback(() => setOpening(false), [])

  return (
    <>
      <div inert={opening}><App /></div>
      {opening && <OpeningLoader onComplete={completeOpening} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Site />
  </StrictMode>,
)
