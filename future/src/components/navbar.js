import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Magnetic from './motion/Magnetic'
import { soundEngine } from '../utils/sound'
import { WHATSAPP_LINK } from '../data/siteData'
import './navbar.css'

const Navbar = () => {
  const [soundOn, setSoundOn] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleSound = () => {
    const next = soundEngine.setEnabled(!soundOn)
    setSoundOn(next)
  }

  const handleNavHover = () => {
    soundEngine.playHoverTick()
  }

  return (
    <>
      <header className="fb-header">
        <div className="fb-header__inner">
          <Magnetic strength={0.22}>
            <Link
              to="/"
              className="fb-header__brand"
              onMouseEnter={handleNavHover}
              onClick={() => setMenuOpen(false)}
              aria-label="FutureBrands Home"
            >
              <img src="/logo.svg" alt="FutureBrands" />
            </Link>
          </Magnetic>

          <nav className="fb-header__nav" aria-label="Main navigation">
            <NavLink
              exact
              to="/"
              className="fb-header__link"
              onMouseEnter={handleNavHover}
            >
              Home
            </NavLink>
            <NavLink
              to="/designs"
              className="fb-header__link"
              onMouseEnter={handleNavHover}
            >
              Designs
            </NavLink>
            <NavLink
              to="/contact"
              className="fb-header__link"
              onMouseEnter={handleNavHover}
            >
              Contact
            </NavLink>
          </nav>

          <div className="fb-header__actions">
            <Magnetic strength={0.25}>
              <button
                type="button"
                className={`fb-sound-btn ${soundOn ? 'is-on' : ''}`}
                onClick={toggleSound}
                aria-label={soundOn ? 'Mute ambient UI sound' : 'Enable ambient UI sound'}
                data-cursor={soundOn ? 'MUTE' : 'SOUND'}
              >
                <span className="fb-sound-btn__bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <span className="fb-sound-btn__text">{soundOn ? 'Sound' : 'Muted'}</span>
              </button>
            </Magnetic>

            <Magnetic strength={0.25}>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="fb-header__cta"
                onMouseEnter={handleNavHover}
                data-cursor="TALK"
              >
                <span>Let&apos;s Talk</span>
              </a>
            </Magnetic>

            <button
              type="button"
              className={`fb-menu-toggle ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`fb-mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="fb-mobile-drawer__links">
          <NavLink exact to="/" onClick={() => setMenuOpen(false)}>
            <span>01</span> Home
          </NavLink>
          <NavLink to="/designs" onClick={() => setMenuOpen(false)}>
            <span>02</span> Designs
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            <span>03</span> Contact
          </NavLink>
        </div>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="fb-pill-btn"
          onClick={() => setMenuOpen(false)}
        >
          Start on WhatsApp
        </a>
      </div>
    </>
  )
}

export default Navbar
