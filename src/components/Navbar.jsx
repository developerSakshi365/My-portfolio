import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home',            href: '/#hero' },
  { label: 'About',           href: '/#about' },
  { label: 'Projects',        href: '/#projects' },
  { label: 'Skills',          href: '/#skills' },
  { label: 'Certifications',  href: '/#certifications' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNav = (href) => {
    setMenuOpen(false)
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(href)
    }
  }

  const handleContact = () => {
    setMenuOpen(false)
    navigate('/contact')
  }

  return (
    <>
      {/* ── DESKTOP NAV ── */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <button className="navbar__logo" onClick={() => handleNav('/#hero')}>
          SV<span>.</span>
        </button>

        <ul className="navbar__links">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <button className="navbar__link" onClick={() => handleNav(href)}>
                {label}
              </button>
            </li>
          ))}
        </ul>

        <button className="navbar__cta" onClick={handleContact}>
          Contact <span className="navbar__cta-arrow">↗</span>
        </button>

        {/* ── MOBILE: hamburger inside navbar ── */}
        <button
          className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setMenuOpen(p => !p)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE MENU OVERLAY ── */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <ul className="mobile-menu__links">
          {NAV_LINKS.map(({ label, href }, i) => (
            <li key={label} style={{ '--i': i }}>
              <button className="mobile-menu__link" onClick={() => handleNav(href)} tabIndex={menuOpen ? 0 : -1}>
                <span className="mobile-menu__num">0{i + 1}</span>
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mobile-menu__footer">
          <button className="mobile-menu__cta" onClick={handleContact} tabIndex={menuOpen ? 0 : -1}>
            GET IN TOUCH ↗
          </button>
          <div className="mobile-menu__socials">
            <a href="https://github.com/developerSakshi365" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>GitHub</a>
            <a href="https://www.linkedin.com/in/sakshi-vishwakarma-21098b27b" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>LinkedIn</a>
          </div>
        </div>
      </div>
    </>
  )
}
