import { Clapperboard, Scissors, GraduationCap, Megaphone } from 'lucide-react'
const items = [
  [Clapperboard, 'Creative Video Production', 'Promotional and cinematic films'],
  [Scissors, 'Professional Video Editing', 'Professional cuts, colour and sound'],
  [GraduationCap, 'Professional Editing Training', 'Hands-on editing with practical training'],
  [Megaphone, 'Social Media Management', 'Social media content and brand growth'],
]
export default function Highlights() {
  return (
    <section className="highlights" aria-label="Business highlights">
      <div className="container">
        <ul className="highlight-list">
          {items.map(([I, t, s]) => (
            <li key={t}><I size={30} strokeWidth={1.5} aria-hidden="true" /><div><strong>{t}</strong><span>{s}</span></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
