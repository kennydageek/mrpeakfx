import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import './opening-loader.css'

// Illustrative EUR/USD sequence in relative chart units.
const quotes = [28, 35, 31, 39, 45, 37, 48, 53, 49, 62, 57, 66, 72, 65, 79, 74, 86]
const candles = quotes.slice(1).map((close, index) => {
  const open = quotes[index]
  const low = Math.min(open, close)
  const high = Math.max(open, close)
  return { close, low, high, rising: close > open }
})

export default function OpeningLoader({ onComplete }) {
  const loader = useRef(null)

  useLayoutEffect(() => {
    const scanDuration = 2.35
    const candleInterval = scanDuration / candles.length
    const chartWidth = () => loader.current.querySelector('.opening-chart').clientWidth
    const context = gsap.context(() => {
      gsap.timeline({ onComplete, defaults: { ease: 'power2.out' } })
        .addLabel('print')
        .fromTo('.opening-scan', { x: 0 }, { x: chartWidth, duration: scanDuration, ease: 'none' }, 'print')
        .fromTo('.opening-scan', { opacity: 0 }, { opacity: 1, duration: 0.24 }, 'print')
        .from('.opening-candle', { scaleY: 0, opacity: 0, duration: 0.32, stagger: candleInterval }, `print+=${candleInterval / 2}`)
        .addLabel('close', scanDuration + 0.25)
        .to('.opening-scan', { opacity: 0, duration: 0.18 }, 'close-=0.25')
        .to('.opening-heading', { opacity: 0, y: -8, duration: 0.28 }, 'close')
        .to('.opening-chart', { scale: 1.045, opacity: 0.35, duration: 0.55 }, 'close')
        .to(loader.current, { opacity: 0, duration: 0.55, ease: 'sine.inOut' }, 'close+=0.09')
    }, loader)
    return () => context.revert()
  }, [onComplete])

  return (
    <div className="opening-loader" ref={loader} role="status" aria-label="Loading Mr. Peak FX">
      <div className="opening-content" aria-hidden="true">
        <div className="opening-heading"><strong>Mr. Peak<span> FX</span></strong><span>EUR/USD</span></div>
        <div className="opening-chart">
          <div className="opening-scan" />
          {candles.map(({ low, high, rising }, index) => {
            const bottom = low - 5 - index % 3
            const top = high + 4 + index % 4
            return (
              <span
                key={index}
                className={`opening-candle ${rising ? 'opening-candle--up' : ''}`}
                style={{
                  '--x': `${(index + 0.5) / candles.length * 100}%`,
                  '--bottom': `${bottom}%`,
                  '--height': `${top - bottom}%`,
                  '--body-bottom': `${(low - bottom) / (top - bottom) * 100}%`,
                  '--body-height': `${(high - low) / (top - bottom) * 100}%`,
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
