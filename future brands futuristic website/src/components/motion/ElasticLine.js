import React, { useRef } from 'react'
import gsap from 'gsap'
import { soundEngine } from '../../utils/sound'

// Signature Trionn-inspired interactive SVG string that bends with the pointer
// and snaps back elastically with an optional synthesized harmonic pluck.
const ElasticLine = ({ className = '', label = 'Hover the line' }) => {
  const pathRef = useRef(null)
  const containerRef = useRef(null)
  const lastPluckRef = useRef(0)

  const defaultPath = 'M 10 80 Q 600 80 1190 80'

  const handleMouseMove = (e) => {
    const box = containerRef.current
    const path = pathRef.current
    if (!box || !path) return

    const rect = box.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * 1200
    const relY = ((e.clientY - rect.top) / rect.height) * 160
    const clampedY = Math.max(12, Math.min(148, relY))

    gsap.to(path, {
      attr: { d: `M 10 80 Q ${relX.toFixed(1)} ${clampedY.toFixed(1)} 1190 80` },
      duration: 0.28,
      ease: 'power3.out',
    })
  }

  const handleMouseLeave = (e) => {
    const box = containerRef.current
    const path = pathRef.current
    if (!box || !path) return

    const rect = box.getBoundingClientRect()
    const intensity = Math.abs((e.clientX - rect.left) / rect.width)
    const now = Date.now()
    if (now - lastPluckRef.current > 180) {
      soundEngine.playPluck(intensity)
      lastPluckRef.current = now
    }

    gsap.to(path, {
      attr: { d: defaultPath },
      duration: 1.35,
      ease: 'elastic.out(1.2, 0.22)',
    })
  }

  return (
    <div
      ref={containerRef}
      className={`fb-elastic-line ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="PLUCK"
      style={{ position: 'relative', width: '100%', height: '120px', display: 'flex', alignItems: 'center' }}
    >
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '160px', overflow: 'visible', display: 'block' }}
      >
        <path
          ref={pathRef}
          d={defaultPath}
          stroke="rgba(197, 248, 42, 0.55)"
          strokeWidth="1.5"
          fill="transparent"
        />
      </svg>
      {label ? (
        <span
          style={{
            position: 'absolute',
            right: 0,
            bottom: '10px',
            fontSize: '11px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.36)',
            pointerEvents: 'none',
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  )
}

export default ElasticLine
