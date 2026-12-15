import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './CustomCursor.css'

const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('default') // 'default' | 'pointer' | 'label' | 'hand'
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return

    document.body.classList.add('has-custom-cursor')

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.38, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.38, ease: 'power3.out' })

    const onMove = (e) => {
      setVisible(true)
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)

      const target = e.target
      if (!target || typeof target.closest !== 'function') return

      const navLink = target.closest('.fb-header__nav a, .fb-mobile-drawer__links a')
      if (navLink) {
        setLabel('')
        setMode('hand')
        return
      }

      const labeledEl = target.closest('[data-cursor]')
      if (labeledEl) {
        const text = labeledEl.getAttribute('data-cursor') || ''
        setLabel(text)
        setMode(text ? 'label' : 'pointer')
        return
      }

      const interactiveEl = target.closest('a, button, input, textarea, [role="button"]')
      if (interactiveEl) {
        setLabel('')
        setMode('pointer')
        return
      }

      setLabel('')
      setMode('default')
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className={`fb-cursor-dot ${visible ? 'is-visible' : ''} ${mode !== 'default' ? 'is-hidden' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`fb-cursor-ring ${visible ? 'is-visible' : ''} is-${mode}`}
        aria-hidden="true"
      >
        {mode === 'hand' ? (
          <svg className="fb-cursor-ring__hand" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.5 11V4.75a1.5 1.5 0 0 1 3 0V8.5m0-1.5V3.75a1.5 1.5 0 0 1 3 0V8m0-1.25V4.5a1.5 1.5 0 0 1 3 0v5.75l.6-.55a2.1 2.1 0 0 1 2.92.05 2.08 2.08 0 0 1 .18 2.75l-3.8 4.86A5 5 0 0 1 14.96 19H12a5 5 0 0 1-3.85-1.81l-3.03-3.64a1.9 1.9 0 0 1 .17-2.56 1.9 1.9 0 0 1 2.7.01L8.5 11Z" />
          </svg>
        ) : label ? <span className="fb-cursor-ring__label">{label}</span> : null}
      </div>
    </>
  )
}

export default CustomCursor
