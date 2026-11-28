import { Link } from 'react-router-dom'
import { Building2, GraduationCap } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function Studio() {
  return (
    <section className="section" aria-labelledby="studio-title">
      <div className="container studio-grid">
        <Reveal className="studio-copy">
          <p className="eyebrow">Our space</p>
          <h2 id="studio-title">Our Studio</h2>
          <p>A creative workspace designed for video production, editing and skill development, where ideas are shot, edited and learned side by side.</p>
          <Link to="/about" className="btn-x btn-navy">About the Studio</Link>
        </Reveal>
        <figure className="studio-photo">
          <picture>
            <source srcSet="/images/reception.webp" type="image/webp" />
            <img src="/images/reception.jpg" alt="Reception area at ACHYUT MEDIA with the illuminated studio logo" width="1600" height="1200" loading="lazy" />
          </picture>
          <figcaption><Building2 size={18} /> Reception Area</figcaption>
        </figure>
        <figure className="studio-photo">
          <picture>
            <source srcSet="/images/classroom.webp" type="image/webp" />
            <img src="/images/classroom.jpg" alt="Training classroom at ACHYUT MEDIA with editing computers and a wall-mounted display" width="1050" height="1400" loading="lazy" />
          </picture>
          <figcaption><GraduationCap size={18} /> Training Classroom</figcaption>
        </figure>
      </div>
    </section>
  )
}
