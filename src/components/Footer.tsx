import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}
import { INSTAGRAM_URL } from '../data/config'
import { getGeneralWhatsAppUrl } from '../data/whatsapp'

const links = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'All Collections' },
  { to: '/collections/bridal', label: 'Bridal' },
  { to: '/collections/fancy', label: 'Fancy Wear' },
  { to: '/collections/formal', label: 'Formal' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#7B0000' }} className="text-cream/80">
      {/* Gold top accent */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #D4A827, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-1" style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2.6rem', color: '#D4A827', lineHeight: 1 }}>
              Epidote
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.55rem', letterSpacing: '0.35em', color: 'rgba(212,168,39,0.65)', textTransform: 'uppercase', marginBottom: '12px' }}>
              by SSJ
            </p>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(250,247,242,0.5)' }}>
              Handcrafted bridal &amp; fancy garments — made with love, worn with grace.
            </p>
            <div className="flex gap-4 mt-6">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="transition-colors" style={{ color: 'rgba(250,247,242,0.45)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#D4A827')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.45)')}>
                <InstagramIcon size={20} />
              </a>
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="transition-colors" style={{ color: 'rgba(250,247,242,0.45)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#D4A827')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.45)')}>
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5 font-sans" style={{ color: 'rgba(212,168,39,0.55)' }}>
              Explore
            </h4>
            <ul className="space-y-3 text-sm font-sans">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors" style={{ color: 'rgba(250,247,242,0.5)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#FAF7F2')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.5)')}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5 font-sans" style={{ color: 'rgba(212,168,39,0.55)' }}>
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer"
                  className="transition-colors" style={{ color: 'rgba(250,247,242,0.5)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FAF7F2')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.5)')}>
                  WhatsApp Orders
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                  className="transition-colors" style={{ color: 'rgba(250,247,242,0.5)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FAF7F2')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.5)')}>
                  @epidote.ssj on Instagram
                </a>
              </li>
              <li className="text-xs leading-relaxed mt-4 font-sans" style={{ color: 'rgba(250,247,242,0.3)' }}>
                All garments are made to order.<br />
                Custom orders: 3–6 weeks.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 text-center text-xs tracking-widest uppercase font-sans"
          style={{ borderTop: '1px solid rgba(212,168,39,0.15)', color: 'rgba(250,247,242,0.2)' }}>
          © {new Date().getFullYear()} Epidote by SSJ. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
