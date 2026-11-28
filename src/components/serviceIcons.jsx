import { Video, Clapperboard, Lightbulb, GraduationCap, Megaphone, Camera } from 'lucide-react'
const map = { video: Video, clapperboard: Clapperboard, studio: Lightbulb, graduation: GraduationCap, megaphone: Megaphone, camera: Camera }
export default function ServiceIcon({ name, size = 28 }) {
  const I = map[name] || Video
  return <I size={size} strokeWidth={1.6} aria-hidden="true" />
}
