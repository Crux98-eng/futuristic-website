import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Preloader.css'

const Preloader = ({ onComplete }) => {
  const rootRef = useRef(null)
  const counterRef = useRef(null)
  const barRef = useRef(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      if (onComplete) onComplete()
      return
    }

    const progress = { value: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true)
          if (onComplete) onComplete()
        },
      })

      tl.to(progress, {
        value: 100,
        duration: 1.05,
        ease: 'power3.inOut',
        onUpdate: () => {
          const val = Math.round(progress.value)
          if (counterRef.current) {
            counterRef.current.textContent = String(val).padStart(2, '0')
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${val / 100})`
          }
        },
      })
        .to(
          '.fb-preloader__content',
          {
            y: -24,
            opacity: 0,
            duration: 0.38,
            ease: 'power2.in',
          },
          '+=0.08'
        )
        .to(
          rootRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.12'
        )
    }, rootRef)

    return () => ctx.revert()
  }, [onComplete])

  if (done) return null

  return (
    <div ref={rootRef} className="fb-preloader" aria-hidden="true">
      <div className="fb-preloader__glow" />
      <div className="fb-preloader__content">
        <div className="fb-preloader__top">
          <img src="/logo.svg" alt="" className="fb-preloader__logo" />
          <span className="fb-preloader__tag">DIGITAL STUDIO</span>
        </div>

        <div className="fb-preloader__counter-row">
          <span className="fb-preloader__status">INITIALIZING EXPERIENCE</span>
          <div className="fb-preloader__number">
            <span ref={counterRef}>00</span>
            <span className="fb-preloader__percent">%</span>
          </div>
        </div>

        <div className="fb-preloader__track">
          <div ref={barRef} className="fb-preloader__bar" />
        </div>
      </div>
    </div>
  )
}

export default Preloader
