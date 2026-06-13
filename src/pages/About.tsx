import { Link } from 'react-router-dom'
import { MessageCircle, Scissors, Heart, Award } from 'lucide-react'
import { getGeneralWhatsAppUrl } from '../data/whatsapp'
import { INSTAGRAM_URL } from '../data/config'

const designers = [
  {
    initial: 'S',
    name: 'Samia Jafri',
    role: 'Co-Founder & Lead Bridal Designer',
    gradientFrom: '#7B0000',
    gradientTo: '#B71C1C',
    bio: `Samia's love for fabric and form began long before Epidote existed. Growing up surrounded by her mother's embroidery hoops and bolts of silk, she developed an intuitive understanding of what makes a garment truly special — not just its cut or embellishment, but the feeling it gives the woman who wears it.

With years of hands-on experience in bridal couture, Samia leads every bridal commission from first consultation to final fitting. She specialises in traditional Pakistani bridal wear — lehengaas, shararas, ghararas — bringing meticulous attention to embroidery placement, drape, and silhouette. Every bride she works with leaves not just with a garment, but with a piece she will pass down.`,
    speciality: 'Bridal Couture & Zardozi Embroidery',
  },
  {
    initial: 'S',
    name: 'Saima Jafri',
    role: 'Co-Founder & Creative Director',
    gradientFrom: '#A07800',
    gradientTo: '#D4A827',
    bio: `Saima is the creative force behind Epidote's aesthetic identity — from the brand's distinctive red-and-gold palette to the way each collection tells a cohesive story. Her background spans formal fashion training and years of studying South Asian textile traditions, giving her work a rare blend of modern sensibility and cultural depth.

She oversees the fancy and formal collections, translating seasonal trends into wearable pieces that feel timeless rather than fleeting. Saima's strength lies in understanding what her clients want even before they can articulate it — and turning that instinct into a garment that feels entirely, unmistakably theirs.`,
    speciality: 'Fancy Wear, Brand Direction & Fabric Curation',
  },
]

const milestones = [
  { icon: <Scissors size={22} />, label: 'Handcrafted', value: '500+', desc: 'garments made to order' },
  { icon: <Heart size={22} />, label: 'Brides dressed', value: '200+', desc: 'across Pakistan & abroad' },
  { icon: <Award size={22} />, label: 'Years of craft', value: '10+', desc: 'combined design experience' },
]

export default function About() {
  return (
    <div>
      {/* ── Hero ── */}
      <div
        className="py-28 px-6 text-cream text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #7B0000 0%, #B71C1C 55%, #C62828 100%)' }}
      >
        {/* Diamond lattice */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='none' stroke='%23ffffff' stroke-width='0.8'/%3E%3Ccircle cx='20' cy='20' r='1.2' fill='%23D4A827'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.45)' }} />
            <span style={{ color: '#D4A827', fontSize: '16px' }}>✦</span>
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.45)' }} />
          </div>
          <p className="text-xs uppercase font-sans mb-4" style={{ letterSpacing: '0.4em', color: 'rgba(250,247,242,0.45)' }}>
            The Story Behind
          </p>
          <h1 style={{ fontFamily: "'Great Vibes', cursive", fontSize: 'clamp(3.5rem, 10vw, 7rem)', color: '#FAF7F2', lineHeight: 1, marginBottom: '4px' }}>
            Epidote
          </h1>
          <p className="font-sans uppercase mb-6" style={{ fontSize: '0.6rem', letterSpacing: '0.45em', color: '#D4A827' }}>
            by SSJ
          </p>
          <p className="font-heading italic font-light text-gold mt-2" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)' }}>
            Crafted by sisters. Worn with love.
          </p>
        </div>
      </div>

      {/* ── Origin Story ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
            <span style={{ color: '#D4A827', fontSize: '14px' }}>✦</span>
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
          </div>

          <h2 className="font-heading font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Where SSJ Comes From
          </h2>

          <p className="font-sans text-muted leading-relaxed mb-6" style={{ fontSize: '1rem' }}>
            SSJ stands for <span style={{ color: '#B71C1C', fontWeight: 500 }}>Samia &amp; Saima Jafri</span> — two designers, one shared surname, and a lifelong devotion to the art of making clothes that matter. What began as a dream stitched together in a home studio grew into Epidote: a boutique known for its handcrafted bridal and formal wear that blends traditional Pakistani embroidery with clean, contemporary design.
          </p>
          <p className="font-sans text-muted leading-relaxed mb-6" style={{ fontSize: '1rem' }}>
            The name <em>Epidote</em> comes from a gemstone known for its rich green hues and its reputation for bringing growth and abundance — qualities the two sisters wanted woven into every garment they created. Though the brand's palette has evolved to the crimson and gold you see today, the spirit of the stone remains: each piece is meant to be transformative, treasured, and lasting.
          </p>
          <p className="font-sans text-muted leading-relaxed" style={{ fontSize: '1rem' }}>
            Today, Epidote by SSJ dresses brides across Pakistan and beyond — all through a process that begins not with a tape measure, but with a conversation.
          </p>
        </div>
      </section>

      {/* ── Stats / Milestones ── */}
      <div style={{ backgroundColor: '#F0E8DF' }}>
        <div className="max-w-4xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          {milestones.map((m) => (
            <div key={m.label}>
              <div className="flex justify-center mb-3" style={{ color: '#D4A827' }}>{m.icon}</div>
              <p className="font-heading" style={{ fontSize: '2.8rem', color: '#B71C1C', lineHeight: 1 }}>{m.value}</p>
              <p className="font-sans text-xs tracking-widest uppercase mt-1 mb-1" style={{ color: '#1A1A1A', letterSpacing: '0.15em' }}>{m.label}</p>
              <p className="font-sans text-muted text-xs">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Meet the Designers ── */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
            <span style={{ color: '#D4A827', fontSize: '14px' }}>✦</span>
            <div style={{ height: '1px', width: '60px', backgroundColor: 'rgba(212,168,39,0.35)' }} />
          </div>
          <p className="text-xs uppercase font-sans text-muted mb-4" style={{ letterSpacing: '0.4em' }}>The People Behind the Needle</p>
          <h2 className="font-heading font-light" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Meet the Designers
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {designers.map((d) => (
            <div key={d.name} className="flex flex-col">
              {/* Portrait placeholder */}
              <div
                className="relative mb-8 overflow-hidden"
                style={{ aspectRatio: '4/3' }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(145deg, ${d.gradientFrom} 0%, ${d.gradientTo} 100%)` }}
                />
                {/* Subtle lattice on portrait */}
                <div
                  className="absolute inset-0 opacity-[0.08]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='none' stroke='%23ffffff' stroke-width='0.8'/%3E%3C/svg%3E")`,
                  }}
                />
                {/* Initial */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      fontSize: 'clamp(5rem, 12vw, 9rem)',
                      color: 'rgba(250,247,242,0.25)',
                      lineHeight: 1,
                      userSelect: 'none',
                    }}
                  >
                    {d.initial}
                  </span>
                </div>
                {/* Name tag */}
                <div
                  className="absolute bottom-0 left-0 right-0 px-8 py-5"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)' }}
                >
                  <p
                    style={{ fontFamily: "'Great Vibes', cursive", fontSize: '2rem', color: '#FAF7F2', lineHeight: 1 }}
                  >
                    {d.name}
                  </p>
                  <p className="font-sans uppercase text-gold mt-1" style={{ fontSize: '0.6rem', letterSpacing: '0.3em' }}>
                    {d.role}
                  </p>
                </div>
                {/* Replace prompt — shown as subtle text, easy to remove */}
                <p
                  className="absolute top-4 right-4 font-sans text-center"
                  style={{ fontSize: '0.6rem', color: 'rgba(250,247,242,0.3)', letterSpacing: '0.1em' }}
                >
                  Photo coming soon
                </p>
              </div>

              {/* Speciality badge */}
              <div className="flex items-center gap-3 mb-5">
                <div style={{ height: '2px', width: '24px', backgroundColor: '#D4A827' }} />
                <span className="font-sans uppercase text-muted" style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}>
                  {d.speciality}
                </span>
              </div>

              {/* Bio */}
              {d.bio.split('\n\n').map((para, i) => (
                <p key={i} className="font-sans text-muted leading-relaxed mb-4" style={{ fontSize: '0.9rem' }}>
                  {para.trim()}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Craft ── */}
      <div
        className="py-20 px-6 text-cream"
        style={{ background: 'linear-gradient(160deg, #7B0000 0%, #B71C1C 100%)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.4)' }} />
            <span style={{ color: '#D4A827', fontSize: '14px' }}>✦</span>
            <div style={{ height: '1px', width: '50px', backgroundColor: 'rgba(212,168,39,0.4)' }} />
          </div>
          <h2 className="font-heading font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            The Epidote Way
          </h2>
          <p className="font-sans leading-relaxed mb-4" style={{ color: 'rgba(250,247,242,0.7)', fontSize: '1rem', maxWidth: '640px', margin: '0 auto 1rem' }}>
            Every garment begins with a conversation — about the occasion, the woman, the feeling she wants to carry into the room. From there, Samia and Saima collaborate on the design, hand-selecting fabrics from trusted mills and choosing embroideries that suit the wearer's personality, not just the trend.
          </p>
          <p className="font-sans leading-relaxed mb-10" style={{ color: 'rgba(250,247,242,0.7)', fontSize: '1rem', maxWidth: '640px', margin: '0 auto 2.5rem' }}>
            No two pieces are ever identical. That is the promise, and the pride, of Epidote by SSJ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/collections"
              className="bg-cream text-brand text-xs tracking-widest uppercase px-10 py-4 hover:bg-cream-dark transition-colors duration-200 font-sans"
            >
              Explore the Collection
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-cream text-xs tracking-widest uppercase px-10 py-4 font-sans transition-colors"
              style={{ border: '1px solid rgba(250,247,242,0.35)' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <MessageCircle size={14} />
              Start Your Order
            </a>
          </div>
        </div>
      </div>

      {/* ── Instagram nudge ── */}
      <div className="py-12 px-6 text-center" style={{ backgroundColor: '#F0E8DF' }}>
        <p className="font-sans text-muted text-sm mb-3">
          See our work in action —
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading italic text-brand"
          style={{ fontSize: '1.4rem' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#7B0000')}
          onMouseLeave={e => (e.currentTarget.style.color = '#B71C1C')}
        >
          @epidote.ssj
        </a>
      </div>
    </div>
  )
}
