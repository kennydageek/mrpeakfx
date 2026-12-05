import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroVideo from './HeroVideo.jsx'
import Journey from './Journey.jsx'
import Channel, { channelUrl as channel } from './Channel.jsx'
import './styles.css'

gsap.registerPlugin(ScrollTrigger)

const MarketScene = lazy(() => import('./MarketScene.jsx'))

const heroVideoId = 'y52nIU2z44Q'

function Brand() {
  return <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true" />MR<span>PEAK</span><small>FX</small></a>
}

function SiteHeader() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#story">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v14M3 5.5c3.7-1.5 6.7-1 9 1 2.3-2 5.3-2.5 9-1v13c-3.7-1.5-6.7-1-9 1-2.3-2-5.3-2.5-9-1z" /></svg>
            <span>The story</span>
          </a>
          <a href="#watch">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3z" /></svg>
            <span>Watch</span>
          </a>
          <a href="#community">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 5a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2" /></svg>
            <span>Community</span>
          </a>
        </nav>
        <a className="header-cta" href={channel} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3L10 15.3Z" /></svg>
          <span>YouTube</span>
        </a>
      </div>
    </header>
  )
}

export default function App() {
  const page = useRef(null)
  const chart = useRef({ progress: 0, draw: null })

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 761px) and (min-height: 700px)',
    }, ({ conditions }) => {
      if (!conditions.motion) return

      const pinHero = conditions.desktop
      const scene = chart.current
      const playhead = { progress: 0 }
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: pinHero ? () => `+=${Math.round(window.innerHeight * 0.5)}` : 'bottom 35%',
          pin: pinHero,
          scrub: 0.35,
          refreshPriority: 1,
        },
        onUpdate: () => {
          scene.progress = playhead.progress
          scene.draw?.()
        },
      })
        .addLabel('portrait', 0)
        .addLabel('market', 0.18)
        .addLabel('handoff', 0.72)
        .to('.hero-portrait', { scale: 1.075, duration: 0.72 }, 'portrait')
        .to(playhead, { progress: 1, duration: 0.82 }, 'market')
        .to('.hero-copy', { y: -22, duration: 0.28 }, 'handoff')
        .to('.hero-chart', { opacity: 0, duration: 0.28 }, 'handoff')

      gsap.utils.toArray('.scroll-section').forEach((section) => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top 97%', end: 'top 48%', scrub: true },
        })
        timeline.from(section.querySelectorAll('[data-scroll-copy]'), { y: 38, opacity: 0.24, stagger: 0.12 }, 0)
        const image = section.querySelector('[data-scroll-image]')
        if (image) timeline.from(image, { clipPath: 'inset(15% 0 15% 0)', yPercent: 9 }, 0)
      })

      return () => {
        scene.progress = 0
        scene.draw?.()
      }
    }, page)

    let mounted = true
    document.fonts.ready.then(() => {
      if (mounted) ScrollTrigger.refresh()
    })

    return () => {
      mounted = false
      media.revert()
    }
  }, [])

  return (
    <div ref={page} id="top">
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero">
          <div className="hero-visual">
            <img className="hero-portrait" src="/media/mr-peak-hero.webp" width="1080" height="747" alt="Igba Matthew Alexander seated at a desk" fetchPriority="high" />
            <HeroVideo videoId={heroVideoId} />
            <div className="hero-chart"><Suspense fallback={null}><MarketScene chart={chart} /></Suspense></div>
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-name">Forex education with Mr. Peak</p>
              <h1>Read the market.<br /><em>Plan the trade.</em></h1>
              <p className="hero-description">Mr. Peak breaks down forex setups from the daily chart to the entry, explaining how market structure shapes the trades he takes.</p>
              <div className="hero-actions">
                <a className="button" href="#watch">Watch the lessons <span aria-hidden="true">↓</span></a>
                <a className="text-link" href="#story">Meet Mr. Peak <span aria-hidden="true">↘</span></a>
              </div>
            </div>
          </div>
        </section>
        <Journey />
        <Channel />
        <section className="community" id="community">
          <div className="wrap community-inner scroll-section">
            <div className="community-copy">
              <p className="eyebrow" data-scroll-copy>The community</p>
              <h2 data-scroll-copy>Keep learning<br />with <em>Mr. Peak.</em></h2>
              <p className="community-lede" data-scroll-copy>The classroom never really closed. Join the Telegram community for new lessons, trade breakdowns and every new episode as it drops.</p>
              <a className="button" data-scroll-copy href="https://t.me/peakfx_signals" target="_blank" rel="noreferrer">Join on Telegram ↗</a>
            </div>
            <figure className="community-portrait" data-scroll-image>
              <img src="/media/peak-window.jpg" alt="Mr. Peak looking out from the driver’s seat of a car" width="1280" height="1600" loading="lazy" />
            </figure>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <Brand />
        <p>Forex trading involves risk. Content is for education.</p>
        <div><a href={channel} target="_blank" rel="noreferrer">YouTube ↗</a><a href="https://x.com/MrPeakFX" target="_blank" rel="noreferrer">X ↗</a></div>
      </footer>
    </div>
  )
}
