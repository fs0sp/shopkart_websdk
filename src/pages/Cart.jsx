import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, removeFromCart, clearCart, total } = useCart()

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-800">Your cart is empty</h2>
        <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Continue shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Your Cart</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500">
                ₹{item.price.toLocaleString('en-IN')} × {item.qty}
              </p>
            </div>
            <p className="font-bold text-gray-900">
              ₹{(item.price * item.qty).toLocaleString('en-IN')}
            </p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="rounded-md px-3 py-1 text-sm text-red-600 hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
        <div>
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-2xl font-bold text-gray-900">
            ₹{total.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Clear Cart
          </button>
          <button
            onClick={() => alert('This is a demo — checkout is not implemented.')}
            className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Checkout
          </button>
        </div>
      </div>
    </main>
  )
}
