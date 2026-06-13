import { useParams, Link } from 'react-router-dom'
import { MessageCircle, ChevronRight, Check } from 'lucide-react'
import { getProductById } from '../data/products'
import { getProductWhatsAppUrl } from '../data/whatsapp'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const product = getProductById(id ?? '')

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-heading text-4xl mb-4">Product Not Found</h1>
        <p className="text-muted font-sans mb-8">This piece may no longer be available.</p>
        <Link
          to="/collections"
          className="bg-brand text-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-brand-dark transition-colors font-sans"
        >
          Browse Collections
        </Link>
      </div>
    )
  }

  const whatsappUrl = getProductWhatsAppUrl(product.name)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted font-sans tracking-widest uppercase mb-10 flex-wrap">
        <Link to="/" className="hover:text-brand transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/collections" className="hover:text-brand transition-colors">Collections</Link>
        <ChevronRight size={12} />
        <Link
          to={`/collections/${product.category}`}
          className="hover:text-brand transition-colors capitalize"
        >
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span style={{ color: '#1A1A1A' }}>{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        {/* Colour-story image placeholder */}
        <div className="relative lg:sticky lg:top-24" style={{ aspectRatio: '3/4' }}>
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(145deg, ${product.gradientFrom} 0%, ${product.gradientTo} 100%)`,
            }}
          />
          <div className="absolute inset-0 bg-black/10" />
          {product.badge && (
            <span className="absolute top-6 left-6 bg-gold text-brand-dark text-xs tracking-widest uppercase px-3 py-1 font-sans">
              {product.badge}
            </span>
          )}
          <p
            className="absolute bottom-6 left-6 right-6 text-xs font-sans text-center"
            style={{ color: 'rgba(250,247,242,0.45)' }}
          >
            Real photos available on WhatsApp &amp; Instagram
          </p>
        </div>

        {/* Product details */}
        <div className="py-4">
          <p className="text-xs tracking-widest uppercase text-muted font-sans mb-3 capitalize">
            {product.category} Collection
          </p>
          <h1
            className="font-heading font-light leading-tight mb-3"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            {product.name}
          </h1>
          <p className="font-heading text-lg italic text-gold mb-6">{product.tagline}</p>
          <p className="text-2xl font-heading text-brand mb-8">{product.priceRange}</p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-brand text-cream text-sm tracking-widest uppercase px-8 py-5 w-full hover:bg-brand-dark transition-colors duration-200 font-sans mb-3"
          >
            <MessageCircle size={18} />
            Order via WhatsApp
          </a>
          <p className="text-xs text-muted text-center font-sans mb-10">
            Opens WhatsApp with a pre-filled message · No advance payment required
          </p>

          <div className="border-t border-cream-dark pt-8 mb-8">
            <h2 className="font-heading text-xl mb-4">About This Piece</h2>
            <p className="text-sm text-muted font-sans leading-relaxed">{product.description}</p>
          </div>

          <div className="border-t border-cream-dark pt-8">
            <h2 className="font-heading text-xl mb-4">Details &amp; Care</h2>
            <ul className="space-y-3">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm font-sans text-muted">
                  <Check size={14} className="text-gold mt-0.5 flex-shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="mt-10 p-6"
            style={{
              backgroundColor: '#EDE5D8',
              borderLeft: '2px solid #C9A84C',
            }}
          >
            <p className="text-sm font-sans leading-relaxed">
              <span className="font-medium text-brand">All pieces are made to order.</span>{' '}
              Contact us on WhatsApp to discuss fabric choices, color options, custom sizing,
              and delivery timelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
