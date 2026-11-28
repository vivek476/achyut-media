import Seo from '../components/Seo.jsx'
import Hero from '../components/Hero.jsx'
import Highlights from '../components/Highlights.jsx'
import Services from '../components/Services.jsx'
import Portfolio from '../components/Portfolio.jsx'
import Studio from '../components/Studio.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  return (
    <>
      <Seo path="/" title="Achyut Media | Professional Video Editing & Production Studio in Manawar"
        description="Achyut Media is a creative video production and editing studio in Manawar, Madhya Pradesh, offering cinematic video production, professional editing, photography, social media promotion and practical creative training." />
      <Hero />
      <Highlights />
      <Services />
      <Portfolio showFilters showAllLink />
      <Studio />
      <CTA />
    </>
  )
}
