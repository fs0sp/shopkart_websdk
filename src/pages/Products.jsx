import products from '../data/products.json'
import ProductCard from '../components/ProductCard.jsx'

export default function Products() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Featured Products</h1>
        <p className="text-sm text-gray-500">
          Browse our top {products.length} picks and add your favourites to the cart.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}
