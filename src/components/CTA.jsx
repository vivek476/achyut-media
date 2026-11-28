import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { waLink } from '../config.js'
import { WhatsAppIcon } from './Icons.jsx'

export default function CTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <img className="cta-bg" src="/images/achyut-filmstrip.webp" alt="" loading="lazy" width="1600" height="779" />
      <div className="cta-shade" />
      <div className="container cta-inner">
        <h2 id="cta-title">Let&rsquo;s Create Something Amazing Together!</h2>
        <p>Have an idea, project or business to promote? Let&rsquo;s turn your vision into something memorable.</p>
        <div className="hero-actions center">
          <a className="btn-x btn-light" href={waLink('Hello ACHYUT MEDIA, I would like to start a project.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Start Your Project</a>
          <Link className="btn-x btn-outline-light" to="/contact"><Mail size={18} /> Contact Us</Link>
        </div>
      </div>
    </section>
  )
}
