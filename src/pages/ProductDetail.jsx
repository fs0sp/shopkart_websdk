import { useParams, useNavigate, Link } from 'react-router-dom'
import products from '../data/products.json'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-800">Product not found</h2>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Back to products
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back
      </button>

      <div className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-full max-h-96 w-full rounded-xl object-cover"
        />

        <div className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-wide text-indigo-500">
            {product.category}
          </span>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-1 text-amber-500">
            ★ <span className="text-gray-600">{product.rating} rating</span>
          </div>

          <p className="mt-4 text-3xl font-bold text-gray-900">
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          <p className="mt-4 leading-relaxed text-gray-600">
            {product.description}
          </p>

          <div className="mt-auto pt-6">
            <button
              onClick={() => addToCart(product)}
              className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700 sm:w-auto sm:px-8"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
