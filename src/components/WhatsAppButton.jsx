import { WhatsAppIcon } from './Icons.jsx'
import { waLink } from '../config.js'
export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={waLink('Hello ACHYUT MEDIA, I would like to know more about your services.')} target="_blank" rel="noopener noreferrer" aria-label="Chat with ACHYUT MEDIA on WhatsApp">
      <WhatsAppIcon width="30" height="30" />
    </a>
  )
}
