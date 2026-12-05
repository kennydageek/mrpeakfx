import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const prices = [0.6, 0.85, 0.68, 1.1, 0.98, 1.48, 1.65, 1.41, 1.88, 2.25, 1.97, 2.13, 2.55, 2.42, 2.76, 3.07, 2.8, 3.31, 3.66, 3.42, 3.93, 4.16, 3.95, 4.43, 4.65]

export default function MarketScene({ chart }) {
  const holder = useRef(null)

  useEffect(() => {
    const element = holder.current
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) return

    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    element.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-6, 6, 4.5, -4.5, 0.1, 40)
    camera.position.z = 16
    const candles = new THREE.Group()
    const bodyGeometry = new THREE.BoxGeometry(0.19, 1, 0.12)
    const wickGeometry = new THREE.BoxGeometry(0.024, 1, 0.025)
    const rising = new THREE.MeshBasicMaterial({ color: 0xd4ccae, transparent: true, opacity: 0.42 })
    const falling = new THREE.MeshBasicMaterial({ color: 0xe49170, transparent: true, opacity: 0.44 })

    const bars = prices.slice(1).map((close, index) => {
      const open = prices[index]
      const material = close > open ? rising : falling
      const body = new THREE.Mesh(bodyGeometry, material)
      const wick = new THREE.Mesh(wickGeometry, material)
      body.scale.y = Math.abs(close - open)
      wick.scale.y = body.scale.y + 0.28
      body.position.set((index - 11.5) * 0.48, (close + open) / 2 - 2.55, 0)
      const bar = new THREE.Group()
      bar.position.copy(body.position)
      body.position.set(0, 0, 0)
      wick.position.set(0, 0, 0)
      bar.add(body, wick)
      candles.add(bar)
      return bar
    })
    scene.add(candles)

    const playhead = chart.current
    const draw = () => {
      const { progress } = playhead
      candles.rotation.y = progress * -0.72
      candles.rotation.z = progress * 0.11
      candles.position.y = progress * 0.42
      bars.forEach((bar, index) => {
        const reveal = THREE.MathUtils.clamp(0.35 + progress * 1.55 - index * 0.035, 0, 1)
        bar.scale.y = 0.25 + reveal * 0.75
        bar.position.z = reveal * 1.4
      })
      renderer.render(scene, camera)
    }
    playhead.draw = draw
    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = element
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight, false)
      draw()
    })
    resize.observe(element)

    return () => {
      resize.disconnect()
      playhead.draw = null
      bodyGeometry.dispose()
      wickGeometry.dispose()
      rising.dispose()
      falling.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }, [chart])

  return <div className="market-scene" aria-hidden="true" ref={holder} />
}
