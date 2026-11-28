import Seo from '../components/Seo.jsx'
import Portfolio from '../components/Portfolio.jsx'
import CTA from '../components/CTA.jsx'

export default function PortfolioPage() {
  return (
    <>
      <Seo path="/portfolio" title="Portfolio | Video Production Work by Achyut Media"
        description="Watch promotional videos, a grand opening film, an advertisement and a cinematic gym shoot produced by Achyut Media in Manawar." />
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow light">Our work</p>
          <h1>Portfolio</h1>
          <p>Promotional videos, event films, advertisements and cinematic shoots. Tap any project to watch it.</p>
        </div>
      </header>
      <Portfolio showFilters />
      <CTA />
    </>
  )
}
