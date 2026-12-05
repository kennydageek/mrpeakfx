import { useState } from 'react'
import './channel.css'

export const channelUrl = 'https://www.youtube.com/@mrpeakfx'
const subscribeUrl = `${channelUrl}?sub_confirmation=1`

// View counts read from YouTube on 5 December 2026.
const episodes = [
  {
    id: 'vyis4Mub_nY',
    rank: '01',
    guest: 'Dapo Willis',
    title: 'Meet the 30 Year Old Richest Forex Trader in Africa',
    views: '128K+',
    runtime: '1h 39m',
    date: 'Nov 2024',
    hook: 'The most-watched conversation on the channel. Dapo Willis walks through the habits and decisions behind his success in the markets.',
  },
  {
    id: 'p00KghMD2A8',
    rank: '02',
    guest: 'DAX',
    title: 'The Chronicles of DAX and his trading secrets',
    views: '106K+',
    runtime: '1h 44m',
    date: 'Sep 2024',
    hook: 'Nearly two hours with DAX on how he trades and what it took to get there. The second episode on the channel to pass 100,000 views.',
  },
]

const guests = ['Dapo Willis', 'DAX', 'Kelvin_Talent', 'Rondo', 'Kenechukwu', 'Onyeka', 'Divya', 'HabbyFX', 'Kingmahns']

const beats = [
  { n: '01', title: 'The mic', copy: 'The tutor who once filled lecture halls at OAU set up a studio. FX Straight Talk sits traders down for long, unscripted conversations about how they really made it.' },
  { n: '02', title: 'The guests', copy: 'Millionaire traders, record-breaking profit holders and first-time guests from across Africa. Each one brings a different path through the same market.' },
  { n: '03', title: 'The lesson', copy: 'No hype clips. The biggest episodes run well past an hour and a half, because the useful part is the process, the losses and the psychology.' },
]

function Episode({ episode }) {
  const [playing, setPlaying] = useState(false)
  return (
    <article className="episode scroll-section">
      <div className="episode-media" data-scroll-image>
        {playing ? (
          <iframe
            title={`${episode.guest}: ${episode.title}`}
            src={`https://www.youtube-nocookie.com/embed/${episode.id}?autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button className="episode-play" onClick={() => setPlaying(true)} aria-label={`Play the ${episode.guest} episode`}>
            <img src={`/media/yt-${episode.id}.jpg`} alt="" width="1280" height="720" loading="lazy" />
            <span className="episode-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
            <span className="episode-runtime">{episode.runtime}</span>
          </button>
        )}
      </div>
      <div className="episode-info" data-scroll-copy>
        <div className="episode-rank">
          <strong>{episode.rank}</strong>
          <span>Most watched<br />episode</span>
        </div>
        <div>
          <p className="episode-meta"><span>{episode.views} views</span><span>{episode.date}</span></p>
          <h3><em>{episode.guest}.</em> {episode.title}</h3>
          <p className="episode-hook">{episode.hook}</p>
          <a className="episode-link" href={`https://www.youtube.com/watch?v=${episode.id}`} target="_blank" rel="noreferrer">
            Watch on YouTube <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Channel() {
  return (
    <section className="channel" id="watch">
      <div className="wrap">
        <header className="channel-intro scroll-section">
          <div className="channel-badge" data-scroll-copy>
            <span className="channel-live" aria-hidden="true" />
            FX Straight Talk · The podcast
          </div>
          <h2 data-scroll-copy>He kept the chalk.<br /><em>He changed the classroom.</em></h2>
          <p className="channel-lede" data-scroll-copy>
            Mr. Peak still teaches. Only now the lessons come from the people who have already done it, recorded in full and free on YouTube.
          </p>
        </header>

        <ol className="channel-beats scroll-section">
          {beats.map((beat) => (
            <li key={beat.n} data-scroll-copy>
              <span>{beat.n}</span>
              <h3>{beat.title}</h3>
              <p>{beat.copy}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="channel-guests" aria-label="Guests on FX Straight Talk">
        <div className="channel-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              {guests.map((name) => <li key={name}>{name}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="channel-heading scroll-section">
          <p className="eyebrow" data-scroll-copy>Start here</p>
          <h2 data-scroll-copy>The two episodes <em>everyone watched.</em></h2>
        </div>
        <div className="episode-grid">
          {episodes.map((episode) => <Episode key={episode.id} episode={episode} />)}
        </div>

        <aside className="subscribe scroll-section">
          <div className="subscribe-copy" data-scroll-copy>
            <p className="eyebrow">Free on YouTube</p>
            <h2>Pull up a chair <em>at the table.</em></h2>
            <p>Subscribe to catch every new FX Straight Talk episode, trade breakdown and lesson from Mr. Peak as soon as it lands.</p>
          <div className="subscribe-actions">
            <a className="subscribe-button" href={subscribeUrl} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3L10 15.3Z" /></svg>
              Subscribe on YouTube
            </a>
            <a className="subscribe-secondary" href={`${channelUrl}/videos`} target="_blank" rel="noreferrer">Browse all episodes ↗</a>
          </div>
          </div>
          <figure className="subscribe-photo" data-scroll-copy>
            <img src="/media/peak-smile.jpg" alt="Mr. Peak smiling in the driver’s seat" width="1200" height="1600" loading="lazy" />
            <figcaption>Mr. Peak · Host, FX Straight Talk</figcaption>
          </figure>
        </aside>
      </div>
    </section>
  )
}
