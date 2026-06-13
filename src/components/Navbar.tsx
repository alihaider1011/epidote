import { useState, useEffect, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, MessageCircle } from 'lucide-react'
import { getGeneralWhatsAppUrl } from '../data/whatsapp'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/collections', label: 'Collections', end: false },
  { to: '/about', label: 'About', end: true },
  { to: '/contact', label: 'Contact', end: true },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  return (
    <header
      ref={menuRef}
      className="sticky top-0 z-50 backdrop-blur-sm"
      style={{
        backgroundColor: 'rgba(250,247,242,0.97)',
        borderBottom: '1px solid #F0E8DF',
        boxShadow: '0 1px 0 0 rgba(212,168,39,0.25)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[4.5rem] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-none">
          <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2rem', color: '#B71C1C', lineHeight: 1 }}>
            Epidote
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.55rem',
              letterSpacing: '0.35em',
              color: '#D4A827',
              textTransform: 'uppercase',
              marginTop: '1px',
            }}
          >
            by SSJ
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-xs tracking-widest uppercase font-sans transition-colors duration-200 ${
                  isActive ? 'text-brand' : 'text-black/55 hover:text-brand'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 text-cream text-xs tracking-widest uppercase px-5 py-2.5 transition-colors duration-200 font-sans"
            style={{ backgroundColor: '#B71C1C' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#7B0000')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#B71C1C')}
          >
            <MessageCircle size={14} />
            Order Now
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden px-6 py-6 flex flex-col gap-6"
          style={{ backgroundColor: '#FAF7F2', borderTop: '1px solid #F0E8DF' }}
        >
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-xs tracking-widest uppercase font-sans transition-colors ${
                  isActive ? 'text-brand' : 'text-black/55'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 justify-center text-cream text-xs tracking-widest uppercase px-5 py-3 font-sans"
            style={{ backgroundColor: '#B71C1C' }}
          >
            <MessageCircle size={14} />
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
