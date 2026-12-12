import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Magnetic from '../components/motion/Magnetic'
import CaseModal from '../components/CaseModal'
import {
  CONTACT_FORM_ACTION,
  DESIGN_ITEMS,
  EXPERIENCE_POINTS,
  FAQ_ITEMS,
  OBJECTIVES,
  PLATFORM_CAPABILITIES,
  WHATSAPP_LINK,
} from '../data/siteData'
import { soundEngine } from '../utils/sound'

import eric from '../assets/eric.jpg'
import ericV from '../assets/ericV.png'
import techbg from '../assets/techbg.png'
import './home.css'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_TEXT =
  'We create designs that blend aesthetic precision with functional intent, ensuring every pixel carries purpose. Our approach combines bold color harmony, futuristic layouts, and human-centered design thinking — making complex ideas feel simple, elegant, and alive.'

const Home = ({ ready = true }) => {
  const pageRef = useRef(null)
  const videoWrapRef = useRef(null)
  const marqueeTopRef = useRef(null)
  const marqueeBottomRef = useRef(null)

  const [activePlatform, setActivePlatform] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const [selectedCase, setSelectedCase] = useState(null)

  const featuredWorks = DESIGN_ITEMS.filter((item) => item.featured)
  const manifestoWords = MANIFESTO_TEXT.split(' ')

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const ctx = gsap.context(() => {
      // 1. Hero masked line entrance
      gsap.fromTo(
        '.fb-hero__line-inner',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: 'power4.out',
          delay: ready ? 0.05 : 1.1,
        }
      )

      gsap.fromTo(
        '.fb-hero__fade',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          delay: ready ? 0.35 : 1.35,
        }
      )

      // 2. Signature Trionn scroll-scrubbed expanding showreel frame
      if (videoWrapRef.current) {
        gsap.fromTo(
          videoWrapRef.current,
          { scale: 0.82, borderRadius: '34px' },
          {
            scale: 1,
            borderRadius: '18px',
            ease: 'none',
            scrollTrigger: {
              trigger: videoWrapRef.current,
              start: 'top 85%',
              end: 'center center',
              scrub: 1,
            },
          }
        )
      }

      // 3. Manifesto word-by-word scroll illumination
      gsap.fromTo(
        '.fb-manifesto__word',
        { opacity: 0.18, color: '#66707c' },
        {
          opacity: 1,
          color: '#f3f5f3',
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.fb-manifesto',
            start: 'top 78%',
            end: 'bottom 62%',
            scrub: 0.8,
          },
        }
      )

      // 4. Dual-direction infinite marquee
      if (marqueeTopRef.current) {
        gsap.to(marqueeTopRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 24,
          ease: 'none',
        })
      }
      if (marqueeBottomRef.current) {
        gsap.fromTo(
          marqueeBottomRef.current,
          { xPercent: -50 },
          {
            xPercent: 0,
            repeat: -1,
            duration: 26,
            ease: 'none',
          }
        )
      }

      // 5. Staggered reveal for cards & sections
      gsap.utils.toArray('.fb-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })

      // 6. Subtle parallax on odd showcase cards (desktop only)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        gsap.utils.toArray('.fb-work-card--offset').forEach((card) => {
          gsap.fromTo(
            card,
            { y: 54 },
            {
              y: -36,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          )
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [ready])

  return (
    <main ref={pageRef} className="fb-home">
      <Helmet>
        <title>FutureBrands — Design, Brand &amp; Code</title>
        <meta
          property="og:title"
          content="FutureBrands — Digital Design, Branding & Development Studio"
        />
      </Helmet>

      {/* HERO */}
      <section className="fb-hero">
        <div className="fb-hero__aura fb-hero__aura--left" aria-hidden="true" />
        <div className="fb-hero__aura fb-hero__aura--right" aria-hidden="true" />
        <div className="fb-hero__grid-bg" aria-hidden="true" />

        <div className="fb-shell fb-hero__inner">
          <div className="fb-hero__top-meta fb-hero__fade">
            <span className="fb-eyebrow">FutureBrands Studio &middot; Quality Priority</span>
            <span className="fb-hero__pill">Branding &bull; Web &bull; Mobile &bull; Automation</span>
          </div>

          <h1 className="fb-hero__title">
            <span className="fb-line-mask">
              <span className="fb-hero__line-inner">TURNING</span>
            </span>
            <span className="fb-line-mask">
              <span className="fb-hero__line-inner">
                FUTURISTIC <span className="fb-serif-italic fb-hero__italic">ideas</span>
              </span>
            </span>
            <span className="fb-line-mask">
              <span className="fb-hero__line-inner">
                INTO <span className="fb-hero__accent">REALITY.</span>
              </span>
            </span>
          </h1>

          <div className="fb-hero__bottom fb-hero__fade">
            <p className="fb-hero__subtitle">
              We design, brand, create, and code — blending bold visual craft with high-speed
              engineering to help ambitious businesses stand out and grow.
            </p>

            <div className="fb-hero__actions">
              <Magnetic strength={0.28}>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-pill-btn"
                  data-cursor="CHAT"
                  onMouseEnter={() => soundEngine.playHoverTick()}
                >
                  <span>Get Started</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.28}>
                <Link
                  to="/designs"
                  className="fb-pill-btn fb-pill-btn--ghost"
                  data-cursor="WORK"
                  onMouseEnter={() => soundEngine.playHoverTick()}
                >
                  <span>Explore Designs</span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Scroll-Scrubbed Showreel Video */}
        <div className="fb-shell">
          <div ref={videoWrapRef} className="fb-showreel" data-cursor="REEL">
            <video
              src="/togethr-template.mp4"
              loop
              muted
              poster="/hero-bg.png"
              preload="auto"
              autoPlay
              playsInline
              className="fb-showreel__video"
            />
            <div className="fb-showreel__overlay">
              <div className="fb-showreel__badge">
                <span className="fb-showreel__dot" />
                <span>SHOWREEL // DESIGNING PIXELS. BUILDING CODE.</span>
              </div>
              <span className="fb-showreel__scroll">Scroll to explore &darr;</span>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="fb-manifesto">
        <div className="fb-shell fb-manifesto__inner">
          <span className="fb-eyebrow">Creative Manifesto</span>
          <h2 className="fb-manifesto__copy">
            {manifestoWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="fb-manifesto__word">
                {word}{' '}
              </span>
            ))}
          </h2>

          <div className="fb-manifesto__stats fb-reveal">
            <div className="fb-stat">
              <strong>Design + Code</strong>
              <span>End-to-end execution under one roof</span>
            </div>
            <div className="fb-stat">
              <strong>2&ndash;5 Days</strong>
              <span>Average brand &amp; logo identity turnaround</span>
            </div>
            <div className="fb-stat">
              <strong>1&ndash;4 Weeks</strong>
              <span>Full custom websites, apps &amp; automation</span>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <section className="fb-marquee-section" aria-label="Studio capabilities marquee">
        <div className="fb-marquee">
          <div ref={marqueeTopRef} className="fb-marquee__track">
            <span>DESIGNING PIXELS &bull; BUILDING CODE &bull; BRAND IDENTITY &bull; UI / UX &bull; </span>
            <span>DESIGNING PIXELS &bull; BUILDING CODE &bull; BRAND IDENTITY &bull; UI / UX &bull; </span>
          </div>
        </div>
        <div className="fb-marquee fb-marquee--outline">
          <div ref={marqueeBottomRef} className="fb-marquee__track">
            <span>MOBILE APPS &bull; SYSTEM AUTOMATION &bull; DIGITAL CAMPAIGNS &bull; WEB EXPERIENCES &bull; </span>
            <span>MOBILE APPS &bull; SYSTEM AUTOMATION &bull; DIGITAL CAMPAIGNS &bull; WEB EXPERIENCES &bull; </span>
          </div>
        </div>
      </section>

      {/* STAGGERED RECENT WORK SHOWCASE */}
      <section className="fb-work-section">
        <div className="fb-shell">
          <div className="fb-section-head fb-reveal">
            <div>
              <span className="fb-eyebrow">Recent Work</span>
              <h2 className="fb-section-title">
                Selected <span className="fb-serif-italic">projects</span> &amp; digital craft
              </h2>
            </div>
            <p className="fb-section-desc">
              Turning imagination into interaction — explore branding systems, web interfaces, and
              campaigns built to stand out.
            </p>
          </div>

          <div className="fb-work-grid">
            {featuredWorks.map((item, idx) => (
              <article
                key={item.id}
                className={`fb-work-card fb-reveal ${idx % 2 === 1 ? 'fb-work-card--offset' : ''}`}
                data-cursor="VIEW"
                onClick={() => setSelectedCase(item)}
                onMouseEnter={() => soundEngine.playHoverTick()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedCase(item)
                  }
                }}
              >
                <div className="fb-work-card__media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="fb-work-card__badge">{item.category}</span>
                </div>
                <div className="fb-work-card__info">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="fb-work-card__arrow" aria-hidden="true">
                    &nearr;
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="fb-work-footer fb-reveal">
            <Magnetic strength={0.28}>
              <Link
                to="/designs"
                className="fb-pill-btn fb-pill-btn--ghost"
                data-cursor="ALL WORK"
                onMouseEnter={() => soundEngine.playHoverTick()}
              >
                <span>View Full Portfolio ({DESIGN_ITEMS.length} Projects)</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* OBJECTIVES & PRECISION */}
      <section className="fb-objectives-section">
        <div className="fb-shell">
          <div className="fb-precision-banner fb-reveal">
            <div className="fb-precision-banner__copy">
              <span className="fb-eyebrow">Studio Philosophy</span>
              <h2>
                Crafted with precision, built for{' '}
                <span className="fb-serif-italic fb-hero__accent">opportunity.</span>
              </h2>
              <p>
                We work with passion and purpose, turning creativity into real results. From sharp
                visuals to automated workflows, our goal is measurable growth for every project we
                touch.
              </p>
              <Magnetic strength={0.26}>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-pill-btn"
                  data-cursor="CHAT"
                >
                  <span>WhatsApp Us</span>
                </a>
              </Magnetic>
            </div>
            <div className="fb-precision-banner__visual">
              <img src={techbg} alt="FutureBrands creative technology showcase" loading="lazy" />
            </div>
          </div>

          <div className="fb-objectives-grid">
            {OBJECTIVES.map((obj) => (
              <div key={obj.index} className="fb-objective-card fb-reveal">
                <span className="fb-objective-card__index">{obj.index}</span>
                <h3>{obj.title}</h3>
                <p>{obj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GROWTH, FOUNDER SPOTLIGHT & WORLD-CLASS EXPERIENCE */}
      <section className="fb-growth-section">
        <div className="fb-shell fb-growth-grid">
          <div className="fb-growth-left fb-reveal">
            <span className="fb-eyebrow">Founder &amp; Craft</span>
            <h2 className="fb-section-title">
              Multiverse optimized for <span className="fb-hero__accent">growth.</span>
            </h2>
            <p className="fb-section-desc">
              Sleek, responsive digital products that blend clean design with reliable engineering
              for an unforgettable user experience.
            </p>

            <div className="fb-founder-card">
              <p className="fb-founder-card__quote">
                &ldquo;I&apos;m a passionate logo designer and web &amp; app developer who blends
                creativity with technology to craft impactful digital experiences. My mission is to
                turn ideas into brands and brands into experiences.&rdquo;
              </p>
              <div className="fb-founder-card__meta">
                <div className="fb-founder-card__author">
                  <img src={eric} alt="Eric Sakala" />
                  <div>
                    <strong>Eric Sakala</strong>
                    <span>Founder &amp; Creative Developer</span>
                  </div>
                </div>
                <img src="/logo.svg" alt="FutureBrands" className="fb-founder-card__logo" />
              </div>
            </div>
          </div>

          <div className="fb-growth-right fb-reveal">
            <div className="fb-growth-visual">
              <img src="/growth-1400w.png" alt="Brand growth architecture" loading="lazy" />
            </div>

            <div className="fb-experience-card">
              <div className="fb-experience-card__head">
                <img src={ericV} alt="Eric Sakala portrait" className="fb-experience-card__avatar" />
                <div>
                  <span className="fb-eyebrow">A World-Class Experience</span>
                  <h3>Design &bull; Develop &bull; Freelance</h3>
                </div>
              </div>
              <ul className="fb-checklist">
                {EXPERIENCE_POINTS.map((point) => (
                  <li key={point}>
                    <span className="fb-checklist__icon" aria-hidden="true">
                      &#10003;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ONE PLATFORM CAPABILITIES ACCORDION */}
      <section className="fb-platform-section">
        <div className="fb-shell">
          <div className="fb-section-head fb-reveal">
            <div>
              <span className="fb-eyebrow">All-In-One Studio</span>
              <h2 className="fb-section-title">
                All your digital needs on one <span className="fb-hero__accent">platform.</span>
              </h2>
            </div>
            <p className="fb-section-desc">
              From memorable logos to smart websites, mobile apps, and connected integrations —
              everything your brand needs to scale.
            </p>
          </div>

          <div className="fb-platform-grid fb-reveal">
            <div className="fb-platform-visual">
              <img src="/data-1400w.png" alt="FutureBrands unified platform" loading="lazy" />
            </div>

            <div className="fb-accordion-list">
              {PLATFORM_CAPABILITIES.map((cap, idx) => {
                const isOpen = activePlatform === idx
                return (
                  <div
                    key={cap.title}
                    className={`fb-accordion-item ${isOpen ? 'is-open' : ''}`}
                    onClick={() => {
                      soundEngine.playHoverTick()
                      setActivePlatform(isOpen ? -1 : idx)
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActivePlatform(isOpen ? -1 : idx)
                      }
                    }}
                  >
                    <div className="fb-accordion-item__head">
                      <div>
                        <span className="fb-accordion-item__sub">{cap.summary}</span>
                        <h3>{cap.title}</h3>
                      </div>
                      <span className="fb-accordion-item__toggle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                    <div className="fb-accordion-item__body">
                      <p>{cap.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="fb-faq-section">
        <div className="fb-shell">
          <div className="fb-section-head fb-reveal">
            <div>
              <span className="fb-eyebrow">Questions &amp; Answers</span>
              <h2 className="fb-section-title">
                Frequently asked <span className="fb-serif-italic">questions</span>
              </h2>
            </div>
          </div>

          <div className="fb-faq-grid fb-reveal">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.question}
                  className={`fb-faq-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => {
                    soundEngine.playHoverTick()
                    setOpenFaq(isOpen ? -1 : idx)
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setOpenFaq(isOpen ? -1 : idx)
                    }
                  }}
                >
                  <div className="fb-faq-card__head">
                    <h3>{faq.question}</h3>
                    <span className="fb-faq-card__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                  <div className="fb-faq-card__body">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EMBEDDED CONTACT BRIEF */}
      <section className="fb-contact-section">
        <div className="fb-shell">
          <div className="fb-contact-box fb-reveal">
            <div className="fb-contact-box__copy">
              <span className="fb-eyebrow">Direct Brief</span>
              <h2>Contact us through email</h2>
              <p>
                Have a brand identity, website, mobile app, or campaign in mind? Drop your brief
                and we&apos;ll reply quickly with a tailored plan.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="fb-pill-btn fb-pill-btn--ghost"
              >
                <span>Prefer WhatsApp? Message Directly</span>
              </a>
            </div>

            <form className="fb-brief-form" action={CONTACT_FORM_ACTION} method="POST">
              <div className="fb-field">
                <label htmlFor="home-name">Name</label>
                <input
                  type="text"
                  id="home-name"
                  name="name"
                  placeholder="Your name or company"
                  required
                />
              </div>
              <div className="fb-field">
                <label htmlFor="home-email">Email</label>
                <input
                  type="email"
                  id="home-email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="fb-field">
                <label htmlFor="home-message">Project Details</label>
                <textarea
                  id="home-message"
                  name="message"
                  placeholder="Tell us what you want to design or build..."
                  required
                />
              </div>
              <Magnetic strength={0.2}>
                <button type="submit" className="fb-pill-btn" data-cursor="SEND">
                  <span>Send Message</span>
                </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </section>

      <CaseModal item={selectedCase} onClose={() => setSelectedCase(null)} />
    </main>
  )
}

export default Home
