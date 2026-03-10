import React, { useEffect, useRef } from 'react'
import './Cursor.css'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })
  const rafRef  = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX - 5 + 'px'
        dotRef.current.style.top  = e.clientY - 5 + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)

    const animate = () => {
      pos.current.rx += (pos.current.mx - pos.current.rx - 20) * 0.1
      pos.current.ry += (pos.current.my - pos.current.ry - 20) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = pos.current.rx + 'px'
        ringRef.current.style.top  = pos.current.ry + 'px'
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    // Hover inflate
    const hoverEls = document.querySelectorAll('a, button, .hover-target')
    const onEnter = () => {
      dotRef.current?.classList.add('inflated')
      ringRef.current?.classList.add('shrunk')
    }
    const onLeave = () => {
      dotRef.current?.classList.remove('inflated')
      ringRef.current?.classList.remove('shrunk')
    }
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div className="custom-cursor" ref={dotRef} />
      <div className="custom-ring"   ref={ringRef} />
    </>
  )
}
