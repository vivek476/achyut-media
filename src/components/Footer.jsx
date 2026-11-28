import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { BUSINESS, NAV } from '../config.js'
import { services } from '../data/services.js'
import { InstagramIcon, WhatsAppIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <img src="/images/achyut-logo.webp" alt="ACHYUT MEDIA logo" width="96" height="96" loading="lazy" />
          <p>ACHYUT MEDIA is a creative video production and editing studio in Manawar, Madhya Pradesh. {BUSINESS.tagline}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="footer-h">Quick Links</h2>
          <ul>{NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Footer services">
          <h2 className="footer-h">Services</h2>
          <ul>{services.map((s) => <li key={s.id}><Link to="/services" state={{ anchor: s.id }}>{s.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="footer-h">Contact</h2>
          <ul className="footer-contact">
            <li><MapPin size={18} /><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.addressLines.join(' ')}</a></li>
            <li><Phone size={18} /><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></li>
            <li><WhatsAppIcon width="18" height="18" /><a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">{BUSINESS.whatsapp}</a></li>
            <li><Mail size={18} /><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li><InstagramIcon width="18" height="18" /><a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.instagram}</a></li>
            <li><Clock size={18} /><span>{BUSINESS.hours.map(([d, t]) => <span key={d} className="d-block">{d}: {t}</span>)}</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bar"><div className="container">&copy; {new Date().getFullYear()} ACHYUT MEDIA. All rights reserved.</div></div>
    </footer>
  )
}
