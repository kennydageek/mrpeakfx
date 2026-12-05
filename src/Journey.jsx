import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './journey.css'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  {
    mark: 'Ife',
    period: 'Ile-Ife · Before forex',
    label: 'The classroom',
    title: 'A physics tutor at OAU.',
    copy: 'Igba Matthew Alexander built The Peak Construct for Higher Learning around Obafemi Awolowo University. In his own account, he taught more than 8,000 students over five years and wrote two physics textbooks.',
    source: 'https://x.com/MrPeakFX/status/2115064859465228450',
    sourceLabel: 'In Mr. Peak’s own words',
    stat: ['8,000+', 'students taught'],
  },
  {
    mark: '2019',
    period: '2019 · Entrepreneurship',
    label: 'The foundation',
    title: 'The tutorial became a business.',
    copy: 'The Tony Elumelu Foundation selected Matthew for its 2019 entrepreneurship programme in education and training. His work was already reaching beyond the classroom before trading entered the picture.',
    source: 'https://tonyelumelufoundation.org/wp-content/uploads/2019/03/TEF-2019-Selected-Entrepreneurs.pdf',
    sourceLabel: '2019 Tony Elumelu Foundation cohort',
    stat: ['TEF', '2019 entrepreneur'],
  },
  {
    mark: '2021',
    period: '2020–21 · The pivot',
    label: 'The turning point',
    title: 'The teacher became a student again.',
    copy: 'Lockdowns disrupted his in-person business in 2020. Matthew says he ventured into forex in 2021. Income from his tutorial business let him pay for courses and learn without relying on his early trades to cover his bills.',
    source: 'https://www.linkedin.com/posts/matthew-alexander-igba-369514185_mrpeakfx-activity-7367159059432517632-pHlH',
    sourceLabel: 'How Mr. Peak funded his learning',
    stat: ['2021', 'entered forex'],
  },
  {
    mark: '2025',
    period: '2025 · Back to teaching',
    label: 'The market classroom',
    title: 'Back to teaching, with a chart.',
    copy: 'By 2025, Mr. Peak was running free forex mentorship and hosting Forex Trading Straight Talk. In his public trade breakdowns, he explains how he reads the daily chart and then moves to shorter time frames to look for an entry.',
    source: 'https://guardian.ng/news/forex-expert-igba-matthew-alexander-leads-charge-with-largest-trading-podcast-mentorship-programme/',
    sourceLabel: 'The Guardian Nigeria interview',
    stat: ['3,000+', 'mentored in 2025'],
  },
]

const prices = [22, 32, 28, 45, 38, 52, 48, 67, 58, 71, 66, 80]

function Illustration({ index }) {
  return (
    <div className={`journey-art journey-art--${index}`} aria-hidden="true">
      {index === 0 && (
        <>
          <img src="/media/oau.jpg" alt="" width="1280" height="720" loading="lazy" />
          <div className="journey-art-caption"><strong>OAU, Ile-Ife</strong><span>Oduduwa Hall · Eminence190</span></div>
        </>
      )}
      {index === 1 && (
        <>
          <img className="journey-doc" src="/media/tef-2019-list.jpg" alt="" width="960" height="820" loading="lazy" style={{ objectPosition: '20% 52%' }} />
          <div className="journey-art-caption"><strong>TEF 2019</strong><span>Selected entrepreneurs · Nigeria</span></div>
        </>
      )}
      {index === 2 && (
        <div className="journey-market">
          <span>Forex · Illustrative chart</span>
          <div className="journey-bars">
            {prices.map((price, i) => {
              const open = prices[i - 1] ?? 16
              return <i key={i} data-down={price < open} style={{ '--low': `${Math.min(price, open)}%`, '--body': `${Math.abs(price - open)}%` }} />
            })}
          </div>
        </div>
      )}
      {index === 3 && (
        <>
          <img className="journey-doc" src="/media/guardian-interview.jpg" alt="" width="1500" height="1580" loading="lazy" style={{ objectPosition: '50% 0%' }} />
          <div className="journey-art-caption"><strong>The Guardian</strong><span>Nigeria · 3 February 2025</span></div>
        </>
      )}
    </div>
  )
}

export default function Journey() {
  const section = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const media = gsap.matchMedia(section)
    media.add('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const track = section.current.querySelector('.journey-track')
      const panels = gsap.utils.toArray('.journey-panel', section.current)
      const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth)

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-pin',
          start: 'top top',
          end: () => `+=${distance() * 1.15}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          refreshPriority: -1,
          onUpdate: (self) => {
            gsap.set('.journey-progress', { scaleX: self.progress * (panels.length - 1) / panels.length })
            setActive(Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1))))
          },
        },
      })
      trigger.current = slide.scrollTrigger

      panels.forEach((panel) => {
        const opts = { containerAnimation: slide, trigger: panel, scrub: true }
        gsap.fromTo(panel.querySelector('.journey-ghost'), { xPercent: 28 }, { xPercent: -28, ease: 'none', scrollTrigger: { ...opts, start: 'left right', end: 'right left' } })
        gsap.fromTo(panel.querySelector('.journey-art'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { ...opts, start: 'left right', end: 'center center' } })
        gsap.fromTo(panel.querySelector('.journey-media'), { clipPath: 'inset(0 0 0 22% round 18px)' }, { clipPath: 'inset(0 0 0 0% round 18px)', ease: 'none', scrollTrigger: { ...opts, start: 'left 95%', end: 'left 35%' } })
        gsap.from(panel.querySelectorAll('.journey-copy > *'), { y: 40, opacity: 0, stagger: 0.08, ease: 'power2.out', scrollTrigger: { ...opts, start: 'left 70%', end: 'left 25%' } })
        const bars = panel.querySelectorAll('.journey-bars i')
        if (bars.length) gsap.from(bars, { scaleY: 0.1, opacity: 0, stagger: 0.04, ease: 'none', scrollTrigger: { ...opts, start: 'left 80%', end: 'left 20%' } })
      })

      return () => { trigger.current = null }
    })
    return () => media.revert()
  }, [])

  const goTo = (index) => {
    const st = trigger.current
    if (st) {
      window.scrollTo({ top: st.start + (st.end - st.start) * (index / (chapters.length - 1)), behavior: 'smooth' })
    } else {
      document.getElementById(`chapter-${index + 1}`)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="story" id="story" ref={section}>
      <div className="journey-pin">
        <div className="wrap journey-head">
          <div>
            <p className="eyebrow">The journey</p>
            <h2>It began in <em>Ile-Ife.</em></h2>
          </div>
          <p className="journey-count" aria-hidden="true">
            <strong>0{active + 1}</strong><span>/ 0{chapters.length}</span>
          </p>
        </div>

        <div className="journey-viewport">
          <div className="journey-track">
            {chapters.map((chapter, index) => (
              <article id={`chapter-${index + 1}`} className="journey-panel" key={chapter.label} aria-label={`${chapter.label}: ${chapter.title}`}>
                <span className="journey-ghost" aria-hidden="true">{chapter.mark}</span>
                <div className="journey-media">
                  <Illustration index={index} />
                </div>
                <div className="journey-copy">
                  <p className="journey-index"><span>0{index + 1}</span>{chapter.label}</p>
                  <p className="eyebrow">{chapter.period}</p>
                  <h3>{chapter.title}</h3>
                  <p className="journey-text">{chapter.copy}</p>
                  <div className="journey-foot">
                    <p className="journey-stat"><strong>{chapter.stat[0]}</strong><span>{chapter.stat[1]}</span></p>
                    <a className="journey-source" href={chapter.source} target="_blank" rel="noreferrer">{chapter.sourceLabel} <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <nav className="wrap journey-rail" aria-label="Story chapters">
          <div className="journey-rail-line" aria-hidden="true"><div className="journey-progress" /></div>
          {chapters.map(({ label, mark }, index) => (
            <button
              key={label}
              type="button"
              onClick={() => goTo(index)}
              aria-current={active === index ? 'step' : undefined}
            >
              <i aria-hidden="true" />
              <strong>{mark}</strong>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}
