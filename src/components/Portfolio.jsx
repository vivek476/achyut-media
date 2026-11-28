import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import { InstagramIcon, YouTubeIcon } from './Icons.jsx'
import VideoModal from './VideoModal.jsx'
import Reveal from './Reveal.jsx'

function Card({ p, onOpen }) {
  const Platform = p.platform === 'YouTube' ? YouTubeIcon : InstagramIcon
  return (
    <article className={`work-card ${p.format}`}>
      <button className="work-thumb" onClick={() => onOpen(p)} aria-label={`Play ${p.title} (${p.platform})`}>
        {p.thumbnail ? (
          <img src={p.thumbnail} alt={`${p.title} thumbnail`} loading="lazy" width="480" height="360" />
        ) : (
          <span className="work-poster">
            <img src="/images/achyut-logo.webp" alt="" loading="lazy" width="96" height="96" />
            <span>{p.category}</span>
          </span>
        )}
        <span className="play-badge"><Play size={26} fill="currentColor" /></span>
      </button>
      <div className="work-meta">
        <div><h3>{p.title}</h3><p>{p.category}</p></div>
        <span className={`platform platform-${p.platform.toLowerCase()}`} title={p.platform}><Platform /><span className="visually-hidden">{p.platform}</span></span>
      </div>
    </article>
  )
}

export default function Portfolio({ showFilters = true, showAllLink = false }) {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const cats = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <section className="section section-tint" aria-labelledby="portfolio-title">
      <div className="container">
        <Reveal className="section-head split">
          <div><p className="eyebrow">Our work</p><h2 id="portfolio-title">Featured Portfolio</h2></div>
          {showFilters && (
            <div className="filters" role="group" aria-label="Filter portfolio by category">
              {cats.map((c) => (
                <button key={c} className={`pill ${filter === c ? 'is-active' : ''}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
              ))}
            </div>
          )}
        </Reveal>
        <div className="work-grid">
          {list.map((p) => <Card key={p.id} p={p} onOpen={setActive} />)}
        </div>
        {showAllLink && <div className="section-foot"><Link to="/portfolio" className="btn-x btn-navy">See Full Portfolio</Link></div>}
      </div>
      {active && <VideoModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
