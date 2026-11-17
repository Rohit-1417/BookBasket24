import React from 'react'

function BookCard({ book, onAddToCart, added }) {
  const outOfStock = book.stock <= 0

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
        {book.cover_iamge ? (
          <img
            src={book.cover_iamge}
            alt={book.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">📚</div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 shadow">
          {book.category}
        </span>

        {outOfStock && (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 font-semibold text-slate-900" title={book.title}>
          {book.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-sm text-slate-500">{book.author}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-[#a0391d]">
            ₹{Number(book.price).toFixed(0)}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(book)}
            disabled={outOfStock}
            className="cursor-pointer rounded-full bg-[#a0391d] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#862f17] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
