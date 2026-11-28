import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import CTA from '../components/CTA.jsx'
import Reveal from '../components/Reveal.jsx'
import ServiceIcon from '../components/serviceIcons.jsx'
import { services } from '../data/services.js'
import { waLink } from '../config.js'
import { WhatsAppIcon } from '../components/Icons.jsx'

export default function ServicesPage() {
  const { state } = useLocation()
  useEffect(() => {
    if (state?.anchor) setTimeout(() => document.getElementById(state.anchor)?.scrollIntoView({ behavior: 'smooth' }), 80)
  }, [state])
  return (
    <>
      <Seo path="/services" title="Video Production & Editing Services in Manawar | Achyut Media"
        description="Cinematic videos and ad films, video editing and post production, shooting studio, professional training, social media content and photography in Manawar." />
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow light">What we do</p>
          <h1>Our Services</h1>
          <p>Video production, editing, training and brand promotion from one studio in Manawar.</p>
        </div>
      </header>
      <section className="section">
        <div className="container service-detail-list">
          {services.map((s) => (
            <Reveal as="article" className="service-detail" id={s.id} key={s.id}>
              <span className="service-icon big"><ServiceIcon name={s.icon} size={40} /></span>
              <div>
                <h2 className="h3">{s.title}</h2>
                <p>{s.description}</p>
                <ul className="check-list">{s.highlights.map((h) => <li key={h}><Check size={18} /> {h}</li>)}</ul>
                <a className="btn-x btn-navy" href={waLink(`Hello ACHYUT MEDIA, I am interested in: ${s.title}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Enquire on WhatsApp</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
