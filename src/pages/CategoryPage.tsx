import { useParams, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, getProductsByCategory } from '../data/products'
import type { Category } from '../data/products'

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const cat = categories[category as Category]

  if (!cat) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-heading text-4xl mb-4">Collection Not Found</h1>
        <p className="text-muted font-sans mb-8">This collection doesn't exist.</p>
        <Link
          to="/collections"
          className="bg-brand text-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-brand-dark transition-colors font-sans"
        >
          View All Collections
        </Link>
      </div>
    )
  }

  const catProducts = getProductsByCategory(category as Category)

  return (
    <div>
      <div
        className="py-24 px-6 text-cream text-center"
        style={{
          background: `linear-gradient(135deg, #B71C1C 0%, #7B0000 100%)`,
        }}
      >
        <p
          className="text-xs uppercase font-sans mb-4"
          style={{ letterSpacing: '0.4em', color: 'rgba(250,247,242,0.45)' }}
        >
          Collection
        </p>
        <h1
          className="font-heading font-light tracking-wide"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          {cat.name}
        </h1>
        <p
          className="mt-4 text-sm font-sans max-w-md mx-auto"
          style={{ color: 'rgba(250,247,242,0.55)' }}
        >
          {cat.description}
        </p>
      </div>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <p className="text-sm text-muted font-sans mb-12">
          {catProducts.length} piece{catProducts.length !== 1 ? 's' : ''} in this collection
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {catProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
