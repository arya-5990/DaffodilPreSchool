import { useState, useEffect } from 'react'
import './WhimsicalNav.css'

const navLinks = [
  { label: '🌿 Our Garden', href: '#about' },
  { label: '🌱 Learning Paths', href: '#programs' },
  { label: '🌟 Stories', href: '#testimonials' },
  { label: '📸 Garden Life', href: '#gallery' },
]

export default function WhimsicalNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`whimsical-nav ${scrolled ? 'scrolled' : ''}`} role="banner">
      <div className="nav-inner container">
        {/* Logo */}
        <a href="#home" className="nav-logo" aria-label="Daffodil Preschool Home">
          <img src="/daffodil_mascot.png" alt="Daffodil logo" className="nav-logo-img animate-wiggle" />
          <div className="nav-logo-text">
            <span className="nav-logo-name">Daffodil</span>
            <span className="nav-logo-tagline">Preschool</span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="nav-links" aria-label="Main navigation">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="nav-link" id={`nav-link-${link.href.slice(1)}`}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#playdate" className="btn btn-primary nav-cta" id="nav-cta-btn">
          Book a Playdate 🌸
        </a>

        {/* Mobile Hamburger */}
        <button
          className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          id="nav-hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav-mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {navLinks.map(link => (
          <a key={link.href} href={link.href} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="#playdate" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
          Book a Playdate 🌸
        </a>
      </div>
    </header>
  )
}
