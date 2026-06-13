import { Link } from 'react-router-dom'
import { MessageCircle, ArrowRight, Scissors, Star, Package } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { getFeaturedProducts, categories } from '../data/products'
import { getGeneralWhatsAppUrl } from '../data/whatsapp'
import { INSTAGRAM_URL } from '../data/config'

const MARQUEE_ITEMS = [
  'Custom Made', 'Hand Embroidered', 'Bridal Specialists',
  'Fancy Wear', 'Formal Collections', 'Made to Order',
  'Custom Made', 'Hand Embroidered', 'Bridal Specialists',
  'Fancy Wear', 'Formal Collections', 'Made to Order',
]

const VALUES = [
  {
    icon: <Scissors size={28} className="text-gold" />,
    title: 'Made to Measure',
    desc: 'Every garment is custom crafted to your exact measurements and specifications. No off-the-rack compromises.',
  },
  {
    icon: <Star size={28} className="text-gold" />,
    title: 'Master Craftswomen',
    desc: 'Our artisans bring decades of experience in traditional embroidery and modern silhouettes to each piece.',
  },
  {
    icon: <Package size={28} className="text-gold" />,
    title: 'Easy WhatsApp Ordering',
    desc: 'Browse, choose, and order directly on WhatsApp. Simple, personal, and completely free of charge.',
  },
]

export default function Home() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[100dvh] flex flex-col items-center justify-center text-cream px-6 py-16"
        style={{
          background: 'linear-gradient(160deg, #7B0000 0%, #B71C1C 45%, #C62828 75%, #B71C1C 100%)',
        }}
      >
        {/* diamond lattice — textile-inspired */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='none' stroke='%23ffffff' stroke-width='0.8'/%3E%3Ccircle cx='20' cy='20' r='1.2' fill='%23D4A827'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative text-center max-w-4xl">
          {/* Gold ornament */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.45)' }} />
            <span style={{ color: '#D4A827', fontSize: '16px' }}>✦</span>
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.45)' }} />
          </div>

          {/* Brand in script */}
          <h1
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 'clamp(3rem, 14vw, 10rem)',
              color: '#FAF7F2',
              lineHeight: 1,
              marginBottom: '4px',
            }}
          >
            Epidote
          </h1>

          {/* by SSJ */}
          <p
            className="font-sans uppercase mb-6"
            style={{ fontSize: '0.6rem', letterSpacing: '0.45em', color: '#D4A827' }}
          >
            by SSJ
          </p>

          <p
            className="font-heading italic font-light text-gold mb-8"
            style={{ fontSize: 'clamp(1rem, 3vw, 2rem)' }}
          >
            Luxury Bridal &amp; Formal Wear
          </p>

          <p
            className="text-sm font-sans leading-relaxed max-w-lg mx-auto mb-12"
            style={{ color: 'rgba(250,247,242,0.65)' }}
          >
            Handcrafted bridal and fancy garments made with the finest fabrics and
            intricate embellishments. Every piece tells your story.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/collections"
              className="bg-cream text-brand text-xs tracking-widest uppercase px-10 py-4 hover:bg-cream-dark transition-colors duration-200 font-sans"
            >
              Explore Collection
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-cream text-xs tracking-widest uppercase px-10 py-4 hover:bg-white/10 transition-colors duration-200 font-sans"
              style={{ border: '1px solid rgba(250,247,242,0.35)' }}
            >
              <MessageCircle size={14} />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: 'rgba(250,247,242,0.35)' }}
        >
          <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
          <div className="w-px h-12 bg-white/25" />
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="bg-gold overflow-hidden py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          {MARQUEE_ITEMS.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 mx-6 text-xs tracking-widest uppercase font-sans text-brand-dark"
            >
              {item}
              <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Collections ── */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          {/* Desi ornament divider */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
            <span style={{ color: '#D4A827', fontSize: '14px' }}>✦</span>
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
          </div>
          <p
            className="text-xs uppercase font-sans text-muted mb-4"
            style={{ letterSpacing: '0.4em' }}
          >
            Our Collections
          </p>
          <h2
            className="font-heading font-light"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Dressed for Every Occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.entries(categories) as [string, (typeof categories)[keyof typeof categories]][]).map(
            ([key, cat]) => (
              <Link
                key={key}
                to={`/collections/${key}`}
                className="group relative overflow-hidden flex flex-col justify-end p-5 sm:p-8"
                style={{
                  aspectRatio: '4/5',
                  background: `linear-gradient(145deg, ${cat.gradient.from} 0%, ${cat.gradient.to} 100%)`,
                }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="relative">
                  <p
                    className="text-xs tracking-widest uppercase font-sans mb-2"
                    style={{ color: 'rgba(250,247,242,0.55)' }}
                  >
                    Collection
                  </p>
                  <h3 className="font-heading text-3xl text-cream mb-3">{cat.name}</h3>
                  <p
                    className="text-sm font-sans mb-6 leading-relaxed"
                    style={{ color: 'rgba(250,247,242,0.65)' }}
                  >
                    {cat.description}
                  </p>
                  <span className="flex items-center gap-2 text-xs tracking-widest uppercase text-gold font-sans group-hover:gap-4 transition-all duration-300">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            )
          )}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-24 px-6 bg-cream-dark">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <p
              className="text-xs uppercase font-sans text-muted mb-4"
              style={{ letterSpacing: '0.4em' }}
            >
              Handpicked For You
            </p>
            <h2
              className="font-heading font-light"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              Featured Pieces
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 border border-brand text-brand text-xs tracking-widest uppercase px-10 py-4 hover:bg-brand hover:text-cream transition-colors duration-200 font-sans"
            >
              View All Collections <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Epidote ── */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase font-sans text-muted mb-4"
            style={{ letterSpacing: '0.4em' }}
          >
            The Epidote Promise
          </p>
          <h2
            className="font-heading font-light"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {VALUES.map((v) => (
            <div key={v.title} className="text-center">
              <div className="flex justify-center mb-5">{v.icon}</div>
              <h3 className="font-heading text-2xl mb-3">{v.title}</h3>
              <p className="text-sm text-muted font-sans leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Instagram CTA ── */}
      <section
        className="py-24 px-6 text-cream text-center"
        style={{ background: 'linear-gradient(135deg, #7B0000 0%, #B71C1C 100%)' }}
      >
        <p
          className="text-xs uppercase font-sans mb-4"
          style={{ letterSpacing: '0.4em', color: 'rgba(250,247,242,0.45)' }}
        >
          Stay Connected
        </p>
        <h2
          className="font-heading font-light mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Follow Our Journey
        </h2>
        <p
          className="text-sm font-sans max-w-md mx-auto mb-8"
          style={{ color: 'rgba(250,247,242,0.55)' }}
        >
          See our latest creations, behind-the-scenes craftsmanship, and real bridal
          moments on Instagram.
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-cream text-xs tracking-widest uppercase px-10 py-4 hover:bg-white/10 transition-colors font-sans"
          style={{ border: '1px solid rgba(250,247,242,0.3)' }}
        >
          @epidote.ssj on Instagram
        </a>
      </section>
    </>
  )
}
