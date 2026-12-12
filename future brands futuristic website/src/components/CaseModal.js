import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Magnetic from './motion/Magnetic'
import { WHATSAPP_LINK } from '../data/siteData'
import './CaseModal.css'

const CaseModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    if (window.__fbLenis) window.__fbLenis.stop()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (window.__fbLenis) window.__fbLenis.start()
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fb-modal-title"
      onClick={onClose}
    >
      <div className="fb-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="fb-modal__close"
          onClick={onClose}
          aria-label="Close project preview"
          data-cursor="CLOSE"
        >
          &times;
        </button>

        <div className="fb-modal__media">
          <img src={item.image} alt={item.title} />
        </div>

        <div className="fb-modal__body">
          <div className="fb-modal__meta">
            <span className="fb-eyebrow">{item.category}</span>
            <span className="fb-modal__year">{item.year}</span>
          </div>

          <h2 id="fb-modal-title" className="fb-modal__title">
            {item.title}
          </h2>
          <p className="fb-modal__desc">{item.description}</p>

          {item.tags && item.tags.length > 0 ? (
            <div className="fb-modal__tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          ) : null}

          <div className="fb-modal__actions">
            <Magnetic strength={0.25}>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="fb-pill-btn"
              >
                <span>Request Similar Work</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link to="/contact" className="fb-pill-btn fb-pill-btn--ghost" onClick={onClose}>
                <span>Send a Brief</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CaseModal
