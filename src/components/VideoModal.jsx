import { useEffect, useRef } from 'react'
import { X, ExternalLink } from 'lucide-react'

export default function VideoModal({ project, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('a[href],button,iframe')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose])

  const isPortrait = project.format === 'portrait'
  return (
    <div className="modal-x" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal-box ${isPortrait ? 'is-portrait' : 'is-landscape'}`} role="dialog" aria-modal="true" aria-label={project.title} ref={dialogRef}>
        <div className="modal-top">
          <h3>{project.title}</h3>
          <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close video"><X size={22} /></button>
        </div>
        <div className={`modal-frame ${isPortrait ? 'ratio-portrait' : 'ratio-landscape'}`}>
          {project.type === 'mp4' ? (
            <video src={project.src} controls autoPlay playsInline poster={project.thumbnail || undefined} />
          ) : (
            <iframe src={project.embedUrl} title={project.title} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          )}
        </div>
        <p className="modal-note">
          {project.type === 'instagram' ? 'If the Reel does not load here, open it directly on Instagram.' : 'Not playing? Open it on YouTube.'}
          {' '}
          <a href={project.url} target="_blank" rel="noopener noreferrer">Watch on {project.platform} <ExternalLink size={14} /></a>
        </p>
      </div>
    </div>
  )
}
