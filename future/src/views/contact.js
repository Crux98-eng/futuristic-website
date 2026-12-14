import React, { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet'
import gsap from 'gsap'

import Magnetic from '../components/motion/Magnetic'
import { CONTACT_EMAIL, CONTACT_FORM_ACTION, WHATSAPP_LINK } from '../data/siteData'
import { soundEngine } from '../utils/sound'
import './page.css'

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery',
    detail: 'Share your vision, timeline, and rough idea via brief or WhatsApp.',
  },
  {
    num: '02',
    title: 'Direction',
    detail: 'We craft visual concepts, architecture, and motion direction tailored to your brand.',
  },
  {
    num: '03',
    title: 'Build & Launch',
    detail: 'Polished design, responsive engineering, and post-launch support.',
  },
]

const Contact = () => {
  const pageRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fb-contact-anim',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out' }
      )
    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <main ref={pageRef} className="fb-route-page">
      <Helmet>
        <title>Contact — FutureBrands</title>
      </Helmet>

      <div className="fb-route-page__aura" aria-hidden="true" />

      <section className="fb-shell fb-route-hero">
        <span className="fb-eyebrow fb-contact-anim">Start a Project</span>
        <h1 className="fb-contact-anim">
          Tell FutureBrands what you want to <span className="fb-serif-italic">build next.</span>
        </h1>
        <p className="fb-contact-anim">
          Send the idea, deadline, budget range, or even the rough version. We&apos;ll shape the
          creative and technical direction from there.
        </p>

        <div className="fb-contact-anim" style={{ marginTop: '28px' }}>
          <Magnetic strength={0.28}>
            <a
              className="fb-pill-btn"
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CHAT"
              onMouseEnter={() => soundEngine.playHoverTick()}
            >
              <span>WhatsApp Studio Directly</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17L17 7M17 7H8M17 7V16" />
              </svg>
            </a>
          </Magnetic>
        </div>
      </section>

      <section className="fb-shell fb-contact-panel fb-contact-anim">
        <div className="fb-contact-panel__info">
          <span className="fb-eyebrow">Email Brief</span>
          <h2>Send a quick brief</h2>
          <p>
            Use the form for logo design, brand identity, websites, mobile apps, automation, or
            digital campaigns. Direct email: <strong>{CONTACT_EMAIL}</strong>.
          </p>

          <div className="fb-process-list">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="fb-process-item">
                <span>{step.num}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form className="fb-route-form" action={CONTACT_FORM_ACTION} method="POST">
          <div className="fb-field">
            <label htmlFor="contact-name">Name</label>
            <input type="text" id="contact-name" name="name" placeholder="Your name" required />
          </div>

          <div className="fb-field">
            <label htmlFor="contact-email">Email</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="fb-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell us about your project, goals, and timeline..."
              required
            />
          </div>

          <Magnetic strength={0.22}>
            <button type="submit" className="fb-pill-btn" data-cursor="SEND">
              <span>Send Brief</span>
            </button>
          </Magnetic>
        </form>
      </section>
    </main>
  )
}

export default Contact
