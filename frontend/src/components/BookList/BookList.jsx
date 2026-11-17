import React, { useEffect, useState } from 'react'
import BookCard from '../BookCard/BookCard'
import { getBooks } from '../../services/bookService'

// Read the cart saved in the browser
const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cart, setCart] = useState(getCart)

  // Load books from the backend once
  useEffect(() => {
    getBooks()
      .then((data) => setBooks(data.books || []))
      .catch(() => setError('Could not load books. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  // Add a book to the cart, or increase its quantity
  const handleAddToCart = (book) => {
    const current = getCart()
    const item = current.find((b) => b.id === book.id)

    let updated
    if (item) {
      updated = current.map((b) =>
        b.id === book.id ? { ...b, quantity: Math.min(b.quantity + 1, book.stock) } : b
      )
    } else {
      updated = [
        ...current,
        { id: book.id, title: book.title, price: book.price, cover: book.cover_iamge, quantity: 1 },
      ]
    }

    localStorage.setItem('cart', JSON.stringify(updated))
    setCart(updated)
  }

  return (
    <section className="w-full px-[20px] pb-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Popular Books</h2>
          <p className="mt-1 text-sm text-slate-500">Pick your next favourite read</p>
        </div>
      </div>

      {/* Loading: grey placeholder cards */}
      {loading && (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="aspect-[3/4] bg-slate-200" />
              <div className="space-y-2 p-4">
                <div className="h-4 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-1/2 rounded bg-slate-200" />
                <div className="h-8 w-full rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* No books */}
      {!loading && !error && books.length === 0 && (
        <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">
          No books available right now.
        </p>
      )}

      {/* Book cards */}
      {!loading && !error && books.length > 0 && (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={handleAddToCart}
              added={cart.some((item) => item.id === book.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default BookList
