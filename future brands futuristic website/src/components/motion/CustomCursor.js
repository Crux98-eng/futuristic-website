import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './CustomCursor.css'

const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('default') // 'default' | 'pointer' | 'label'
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
        {label ? <span className="fb-cursor-ring__label">{label}</span> : null}
      </div>
    </>
  )
}

export default CustomCursor
