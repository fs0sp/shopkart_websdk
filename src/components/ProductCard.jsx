import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { pushViewProductEvent } from '../lib/aep.js'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  function handleViewProduct() {
    // Push the view-product event so the ACDL Rule fires, then navigate.
    pushViewProductEvent(product)
    navigate(`/product/${product.id}`)
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-indigo-500">
          {product.category}
        </span>
        <h3 className="mt-1 text-lg font-semibold text-gray-800">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-sm text-amber-500">
          ★ <span className="text-gray-600">{product.rating}</span>
        </div>

        <p className="mt-2 text-xl font-bold text-gray-900">
          ₹{product.price.toLocaleString('en-IN')}
        </p>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Add to Cart
          </button>
          <button
            onClick={handleViewProduct}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 view-product-btn"
          >
            View Product
          </button>
        </div>
      </div>
    </div>
  )
}
