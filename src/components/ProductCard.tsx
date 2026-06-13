import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '../data/products'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="relative overflow-hidden aspect-[3/4]">
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{
            background: `linear-gradient(145deg, ${product.gradientFrom} 0%, ${product.gradientTo} 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

        {product.badge && (
          <span
            className="absolute top-4 left-4 text-xs tracking-widest uppercase px-3 py-1 font-sans"
            style={{ backgroundColor: '#D4A827', color: '#7B0000' }}
          >
            {product.badge}
          </span>
        )}

        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-2" style={{ backgroundColor: '#FAF7F2', color: '#B71C1C' }}>
            <ArrowRight size={16} />
          </div>
        </div>
      </div>

      <div className="pt-4">
        <p className="text-xs tracking-widest uppercase text-muted font-sans mb-1 capitalize">
          {product.category}
        </p>
        <h3
          className="font-heading text-xl transition-colors duration-200"
          style={{ color: '#1A1A1A' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#B71C1C')}
          onMouseLeave={e => (e.currentTarget.style.color = '#1A1A1A')}
        >
          {product.name}
        </h3>
        <p className="text-sm text-muted mt-1 font-sans">{product.priceRange}</p>
      </div>
    </Link>
  )
}
