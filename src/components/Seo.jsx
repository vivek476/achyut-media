import { useEffect } from 'react'
import { SITE_URL } from '../config.js'
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}
export default function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    if (SITE_URL) {
      const url = SITE_URL.replace(/\/$/, '') + path
      setMeta('property', 'og:url', url)
      let link = document.head.querySelector('link[rel="canonical"]')
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
      link.href = url
    }
  }, [title, description, path])
  return null
}
