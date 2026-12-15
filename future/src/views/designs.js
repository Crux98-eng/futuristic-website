import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Magnetic from '../components/motion/Magnetic'
import CaseModal from '../components/CaseModal'
import { DESIGN_ITEMS } from '../data/siteData'
import { soundEngine } from '../utils/sound'
import './page.css'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = ['All', 'Branding', 'Web & Apps', 'Campaigns']

function normalizeAngle(rad) {
  let a = rad % (Math.PI * 2)
  if (a > Math.PI) a -= Math.PI * 2
  if (a < -Math.PI) a += Math.PI * 2
  return a
}

const Designs = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCase, setSelectedCase] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const pageRef = useRef(null)
  const wheelStageRef = useRef(null)
  const wheelPinRef = useRef(null)
  const cardRefs = useRef([])
  const archiveRef = useRef(null)
  const lastFrontIdxRef = useRef(0)

  const stateRef = useRef({
    targetScrollProgress: 0,
    springProgress: 0,
    springVelocity: 0,
    dragAngle: 0,
    targetDragAngle: 0,
    driftAngle: 0.25,
    isHoveringCard: false,
    isDragging: false,
    dragStartX: 0,
    dragMoved: false,
    reducedMotion: false,
    pointerTiltX: 0,
    pointerTiltY: 0,
  })

  const wheelItems = useMemo(() => DESIGN_ITEMS, [])
  const totalCards = wheelItems.length

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return DESIGN_ITEMS
    return DESIGN_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const layoutWheelCards = useCallback(() => {
    const cards = cardRefs.current
    if (!cards.length) return

    const s = stateRef.current
    const vw = window.innerWidth
    const isCompact = vw < 900

    // Feed scroll through a small spring so the ribbon settles naturally.
    const scrollProgress = s.reducedMotion ? 0.5 : s.springProgress
    const scrollAngle = scrollProgress * Math.PI * 2.65
    const baseAngle = scrollAngle + s.dragAngle + s.driftAngle

    const radiusX = isCompact ? Math.min(vw * 0.48, 248) : Math.min(vw * 0.39, 590)
    const radiusZ = isCompact ? 185 : 340
    // The whole carousel climbs through the frame as it rotates. At the start
    // it enters from below, then its foreground cards cross centre stage,
    // before the small distant cards leave across the top.
    const ribbonLift = (0.5 - scrollProgress) * (isCompact ? 520 : 720)

    let frontIdx = 0
    let highestZ = -Infinity

    cards.forEach((el, idx) => {
      if (!el) return
      const step = (Math.PI * 2) / totalCards
      const t = normalizeAngle(idx * step - baseAngle)

      // Cards curl around the viewer while the complete ribbon rises upward.
      const x = Math.sin(t) * radiusX + (isCompact ? 0 : 42) + s.pointerTiltX * 14
      const z = Math.cos(t) * radiusZ
      const y =
        ribbonLift +
        (isCompact ? 126 : 184) -
        Math.cos(t - 0.42) * (isCompact ? 84 : 138) -
        Math.sin(t) * (isCompact ? 28 : 44) +
        s.pointerTiltY * 12

      const rotY = -Math.sin(t) * 52
      const rotX = (1 - Math.cos(t)) * -5
      const rotZ = Math.sin(t) * 9 - t * 2.5

      const depthRatio = (z + radiusZ) / (2 * radiusZ) // 0 (back) -> 1 (front)
      // Smaller base artwork keeps the far side of the coil delicate; scale is
      // reserved for the few cards that move directly through the foreground.
      const scale = (isCompact ? 0.28 : 0.22) + Math.pow(depthRatio, 1.65) * (isCompact ? 1.02 : 1.56)
      const opacity = Math.max(0.06, Math.min(1, 0.06 + Math.pow(depthRatio, 1.7) * 0.98))
      const zIndex = z > 45 ? Math.round(300 + z) : Math.round(10 + depthRatio * 14)

      el.style.transform = `perspective(1050px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(zIndex)
      el.style.pointerEvents = depthRatio > 0.34 ? 'auto' : 'none'

      if (z > highestZ) {
        highestZ = z
        frontIdx = idx
      }
    })

    if (lastFrontIdxRef.current !== frontIdx) {
      lastFrontIdxRef.current = frontIdx
      setActiveIndex(frontIdx)
    }
  }, [totalCards])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    stateRef.current.reducedMotion = prefersReduced

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo(
          '.fb-dm-hero__anim',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'power3.out' }
        )
      }

      if (wheelStageRef.current && wheelPinRef.current && !prefersReduced) {
        ScrollTrigger.create({
          trigger: wheelStageRef.current,
          start: 'top top',
          end: '+=3000',
          pin: wheelPinRef.current,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            stateRef.current.targetScrollProgress = self.progress
          },
        })
      }
    }, pageRef)

    let rafId = 0
    const tick = () => {
      const s = stateRef.current
      const springDelta = s.targetScrollProgress - s.springProgress
      s.springVelocity = (s.springVelocity + springDelta * 0.115) * 0.76
      s.springProgress += s.springVelocity
      s.dragAngle += (s.targetDragAngle - s.dragAngle) * 0.09
      if (!prefersReduced && !s.isHoveringCard && !s.isDragging) {
        s.driftAngle += 0.0022
      }
      layoutWheelCards()
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    const onResize = () => layoutWheelCards()
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [layoutWheelCards])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fb-design-card',
        { y: 28, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )
    }, pageRef)
    return () => ctx.revert()
  }, [activeCategory])

  const handleStagePointerDown = (e) => {
    stateRef.current.isDragging = true
    stateRef.current.dragStartX = e.clientX
    stateRef.current.dragMoved = false
  }

  const handleStagePointerMove = (e) => {
    const s = stateRef.current
    const rect = wheelPinRef.current ? wheelPinRef.current.getBoundingClientRect() : null
    if (rect) {
      s.pointerTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      s.pointerTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    if (!s.isDragging) return
    const delta = e.clientX - s.dragStartX
    if (Math.abs(delta) > 6) {
      s.dragMoved = true
    }
    s.dragStartX = e.clientX
    s.targetDragAngle -= delta * 0.0055
  }

  const handleStagePointerUp = () => {
    stateRef.current.isDragging = false
    setTimeout(() => {
      stateRef.current.dragMoved = false
    }, 60)
  }

  return (
    <main ref={pageRef} className="fb-route-page fb-designs-page">
      <Helmet>
        <title>Design in Motion — FutureBrands</title>
      </Helmet>

      {/* TRIONN-STYLE GALLERY-SILVER "DESIGN IN MOTION" ROTATING WHEEL */}
      <section ref={wheelStageRef} className="fb-wheel-stage">
        <div
          ref={wheelPinRef}
          className="fb-wheel-pin"
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerLeave={handleStagePointerUp}
          data-cursor="DRAG"
        >
          {/* Thin architectural orbital spiral lines */}
          <svg
            className="fb-wheel-orbits"
            viewBox="0 0 1440 820"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M 270 112 C 195 45, 520 92, 920 205"
              stroke="rgba(197, 248, 42, 0.2)"
              strokeWidth="1"
            />
            <path
              d="M 250 665 C 420 478, 625 748, 820 600 C 1005 458, 1165 550, 1285 398"
              stroke="rgba(124, 224, 195, 0.16)"
              strokeWidth="1"
            />
          </svg>

          {/* Monumental stacked typography in the center */}
          <div className="fb-wheel-backdrop">
            <h1 className="fb-wheel-title fb-dm-hero__anim">
              <span>DESIGN IN</span>
              <span className="fb-wheel-title__subline">
                EXPLORING IDEAS THROUGH<br />DAILY DESIGN PRACTICE.
              </span>
              <span className="fb-wheel-title__motion">MOTION</span>
            </h1>
          </div>

          {/* 3D Spiraling Wheel of Clean Artwork Cards */}
          <div className="fb-wheel-viewport" aria-label="Rotating 3D design wheel">
            {wheelItems.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                className={`fb-wheel-card ${idx === activeIndex ? 'is-front' : ''}`}
                data-cursor="VIEW"
                onMouseEnter={() => {
                  stateRef.current.isHoveringCard = true
                  soundEngine.playHoverTick()
                }}
                onMouseLeave={() => {
                  stateRef.current.isHoveringCard = false
                }}
                onClick={(e) => {
                  e.stopPropagation()
                  if (stateRef.current.dragMoved) return
                  setSelectedCase(item)
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedCase(item)
                  }
                }}
              >
                <img src={item.image} alt={item.title} draggable="false" />
              </article>
            ))}
          </div>

          {/* Quiet lower anchors from the reference composition */}
          <div className="fb-shell fb-wheel-hud fb-dm-hero__anim">
            <p className="fb-wheel-hud__note">
              Concepts, explorations, and creative experiments shared openly as part of our craft.
            </p>

            <a
              className="fb-wheel-archive-link"
              href="#design-archive"
              data-cursor="ARCHIVE"
            >
              <span>VIEW FULL ARCHIVE</span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* CURATED FILTERABLE ARCHIVE */}
      <section id="design-archive" ref={archiveRef} className="fb-shell fb-archive-section">
        <div className="fb-archive-head">
          <div>
            <span className="fb-eyebrow">All Projects</span>
            <h2 className="fb-archive-title">
              Curated <span className="fb-serif-italic">design</span> archive
            </h2>
          </div>

          <div className="fb-filter-bar" role="tablist" aria-label="Filter designs by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`fb-filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => {
                  soundEngine.playHoverTick()
                  setActiveCategory(category)
                }}
                data-cursor="FILTER"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="fb-design-grid" aria-label="Full design portfolio">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="fb-design-card"
              data-cursor="EXPLORE"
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
              <div className="fb-design-card__media">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="fb-design-card__tag">{item.category}</span>
              </div>
              <div className="fb-design-card__body">
                <div className="fb-design-card__head">
                  <h2>{item.title}</h2>
                  <span>{item.year}</span>
                </div>
                <p>{item.description}</p>
                <span className="fb-design-card__explore">Explore Project &rarr;</span>
              </div>
            </article>
          ))}
        </div>

        <div className="fb-design-booking">
          <Magnetic strength={0.28}>
            <Link to="/contact" className="fb-pill-btn" data-cursor="BOOK">
              <span>Book Us Now</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M7 17L17 7M17 7H8M17 7V16" />
              </svg>
            </Link>
          </Magnetic>
        </div>
      </section>

      <CaseModal item={selectedCase} onClose={() => setSelectedCase(null)} />
    </main>
  )
}

export default Designs
