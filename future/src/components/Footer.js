import React from 'react'
import { Link } from 'react-router-dom'
import ElasticLine from './motion/ElasticLine'
import Magnetic from './motion/Magnetic'
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_LINK } from '../data/siteData'
import { soundEngine } from '../utils/sound'
import './Footer.css'

const Footer = () => {
  const scrollToTop = () => {
    soundEngine.playHoverTick()
    if (window.__fbLenis) {
      window.__fbLenis.scrollTo(0, { duration: 1.4 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="fb-footer">
      <div className="fb-shell">
        <div className="fb-footer__string">
          <ElasticLine label="Hover & pluck the line" />
        </div>

        <div className="fb-footer__hero">
          <div className="fb-footer__headline-wrap">
            <span className="fb-eyebrow">Ready to launch</span>
            <h2 className="fb-footer__title">
              Time to <span className="fb-serif-italic">build</span>
              <br />
              something <span className="fb-footer__accent">unforgettable.</span>
            </h2>
          </div>

          <div className="fb-footer__cta-group">
            <Magnetic strength={0.28}>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="fb-pill-btn"
                data-cursor="CHAT"
                onMouseEnter={() => soundEngine.playHoverTick()}
              >
                <span>Let&apos;s Talk</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic strength={0.28}>
              <Link
                to="/contact"
                className="fb-pill-btn fb-pill-btn--ghost"
                data-cursor="BRIEF"
                onMouseEnter={() => soundEngine.playHoverTick()}
              >
                <span>Send a Brief</span>
              </Link>
            </Magnetic>
          </div>
        </div>

        <div className="fb-footer__grid">
          <div className="fb-footer__brand">
            <img src="/logo.svg" alt="FutureBrands" />
            <p>
              We deliver quality, secure, and authentic creative engineering that turns futuristic
              ideas into measurable business growth.
            </p>
          </div>

          <div className="fb-footer__col">
            <span className="fb-footer__col-label">Explore</span>
            <ul>
              <li>
                <Link to="/" onMouseEnter={() => soundEngine.playHoverTick()}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/designs" onMouseEnter={() => soundEngine.playHoverTick()}>
                  Designs &amp; Case Work
                </Link>
              </li>
              <li>
                <Link to="/contact" onMouseEnter={() => soundEngine.playHoverTick()}>
                  Start a Project
                </Link>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  WhatsApp Studio
                </a>
              </li>
            </ul>
          </div>

          <div className="fb-footer__col">
            <span className="fb-footer__col-label">Social</span>
            <ul>
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => soundEngine.playHoverTick()}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="fb-footer__bottom">
          <span>&copy; 2026 FutureBrands &middot; {CONTACT_EMAIL}</span>
          <button
            type="button"
            className="fb-footer__top-btn"
            onClick={scrollToTop}
            data-cursor="TOP"
          >
            Back to top &uarr;
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
