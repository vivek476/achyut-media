import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV, BUSINESS, waLink } from '../config.js'
import { WhatsAppIcon } from './Icons.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('nav-open') }
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="ACHYUT MEDIA home">
          <img src="/images/achyut-logo.webp" alt="ACHYUT MEDIA logo" width="56" height="56" />
          <span className="brand-name">ACHYUT <span>MEDIA</span></span>
        </Link>
        <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link-x">{n.label}</NavLink>
          ))}
          <a className="btn-x btn-outline-light nav-cta" href={waLink('Hello ACHYUT MEDIA, I would like to know more about your services.')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Get in Touch
          </a>
        </nav>
        <button className="nav-toggle" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  )
}
