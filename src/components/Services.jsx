import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import ServiceIcon from './serviceIcons.jsx'
import Reveal from './Reveal.jsx'

export default function Services() {
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">What we do</p>
          <h2 id="services-title">Our Services</h2>
        </Reveal>
        <div className="service-grid">
          {services.map((s) => (
            <Reveal as="article" className="service-card" key={s.id}>
              <span className="service-icon"><ServiceIcon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
            </Reveal>
          ))}
        </div>
        <div className="section-foot"><Link to="/services" className="btn-x btn-navy">View All Services</Link></div>
      </div>
    </section>
  )
}
