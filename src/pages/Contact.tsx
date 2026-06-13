import { MessageCircle, Clock, Truck } from 'lucide-react'
import { getGeneralWhatsAppUrl } from '../data/whatsapp'
import { INSTAGRAM_URL } from '../data/config'

function InstagramIcon({ size = 22, color }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color ?? 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

export default function Contact() {
  return (
    <div>
      {/* Header */}
      <div
        className="py-24 px-6 text-cream text-center"
        style={{ background: 'linear-gradient(135deg, #B71C1C 0%, #7B0000 100%)' }}
      >
        {/* Gold ornament */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div style={{ height: '1px', width: '40px', backgroundColor: 'rgba(212,168,39,0.4)' }} />
          <span style={{ color: '#D4A827', fontSize: '14px' }}>✦</span>
          <div style={{ height: '1px', width: '40px', backgroundColor: 'rgba(212,168,39,0.4)' }} />
        </div>
        <p className="text-xs uppercase font-sans mb-4" style={{ letterSpacing: '0.4em', color: 'rgba(250,247,242,0.45)' }}>
          We'd Love to Hear From You
        </p>
        <h1 className="font-heading font-light tracking-wide" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
          Get in Touch
        </h1>
        <p className="mt-4 text-sm font-sans max-w-md mx-auto" style={{ color: 'rgba(250,247,242,0.55)' }}>
          Ready to begin your custom order? Have a question? Reach out — we respond quickly.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact options */}
          <div>
            <h2 className="font-heading text-3xl mb-2">How to Reach Us</h2>
            <div style={{ height: '2px', width: '40px', backgroundColor: '#D4A827', marginBottom: '2rem' }} />

            <div className="space-y-10">
              {/* WhatsApp */}
              <div className="flex gap-5 items-start">
                <div className="flex-shrink-0 p-3" style={{ backgroundColor: '#B71C1C' }}>
                  <MessageCircle size={22} color="#FAF7F2" />
                </div>
                <div>
                  <h3 className="font-heading text-xl mb-1">WhatsApp</h3>
                  <p className="text-sm text-muted font-sans leading-relaxed mb-4">
                    The fastest way to order. Send us a message and we'll respond with
                    pricing, fabric options, and a custom quote.
                  </p>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cream text-xs tracking-widest uppercase px-6 py-3 font-sans transition-colors"
                    style={{ backgroundColor: '#B71C1C' }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#7B0000')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#B71C1C')}
                  >
                    <MessageCircle size={12} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex gap-5 items-start">
                <div className="flex-shrink-0 p-3" style={{ backgroundColor: '#D4A827' }}>
                  <InstagramIcon size={22} color="#7B0000" />
                </div>
                <div>
                  <h3 className="font-heading text-xl mb-1">Instagram</h3>
                  <p className="text-sm text-muted font-sans leading-relaxed mb-4">
                    Browse our latest creations and DM us. We share new collections and
                    behind-the-scenes content regularly.
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs tracking-widest uppercase px-6 py-3 font-sans transition-colors"
                    style={{ border: '1px solid #B71C1C', color: '#B71C1C' }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#B71C1C'; e.currentTarget.style.color = '#FAF7F2' }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#B71C1C' }}
                  >
                    <InstagramIcon size={12} />
                    @epidote.ssj
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="p-10" style={{ backgroundColor: '#F0E8DF', borderLeft: '3px solid #D4A827' }}>
            <h2 className="font-heading text-3xl mb-2">Good to Know</h2>
            <div style={{ height: '2px', width: '40px', backgroundColor: '#D4A827', marginBottom: '2rem' }} />
            <div className="space-y-7">
              <div className="flex gap-4 items-start">
                <Clock size={18} style={{ color: '#D4A827', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <h4 className="font-heading text-lg mb-1">Turnaround Times</h4>
                  <p className="text-sm text-muted font-sans leading-relaxed">
                    Bridal pieces: 4–6 weeks<br />
                    Fancy wear: 2–3 weeks<br />
                    Formal wear: 1–2 weeks
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Truck size={18} style={{ color: '#D4A827', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <h4 className="font-heading text-lg mb-1">Shipping</h4>
                  <p className="text-sm text-muted font-sans leading-relaxed">
                    We ship across Pakistan and internationally. All garments are made
                    to your exact measurements.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <MessageCircle size={18} style={{ color: '#D4A827', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <h4 className="font-heading text-lg mb-1">Custom Orders</h4>
                  <p className="text-sm text-muted font-sans leading-relaxed">
                    Don't see what you want? We create fully bespoke pieces.
                    Contact us to discuss your vision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
