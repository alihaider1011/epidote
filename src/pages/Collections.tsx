import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import type { Category } from '../data/products'

export default function Collections() {
  return (
    <div>
      <div
        className="py-24 px-6 text-cream text-center"
        style={{ background: 'linear-gradient(135deg, #B71C1C 0%, #7B0000 100%)' }}
      >
        <p
          className="text-xs uppercase font-sans mb-4"
          style={{ letterSpacing: '0.4em', color: 'rgba(250,247,242,0.45)' }}
        >
          All Collections
        </p>
        <h1
          className="font-heading font-light tracking-wide"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          Our Collections
        </h1>
        <p
          className="mt-4 text-sm font-sans max-w-md mx-auto"
          style={{ color: 'rgba(250,247,242,0.55)' }}
        >
          Every piece is crafted to order. Browse bridal, fancy, and formal collections below.
        </p>
      </div>

      {(Object.entries(categories) as [Category, (typeof categories)[Category]][]).map(([key, cat]) => {
        const catProducts = products.filter((p) => p.category === key)
        return (
          <section key={key} className="py-20 px-6 max-w-7xl mx-auto w-full">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs tracking-widest uppercase text-muted font-sans mb-2">
                  Collection
                </p>
                <h2
                  className="font-heading font-light"
                  style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                >
                  {cat.name}
                </h2>
                <p className="text-sm text-muted font-sans mt-2 max-w-sm">{cat.description}</p>
              </div>
              <Link
                to={`/collections/${key}`}
                className="hidden sm:flex items-center gap-2 text-xs tracking-widest uppercase text-brand border-b border-brand pb-1 hover:text-gold hover:border-gold transition-colors font-sans"
              >
                View All <ArrowRight size={12} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {catProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
