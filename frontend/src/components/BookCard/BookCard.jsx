import React from 'react'

function BookCard({ book, onAddToCart, added }) {
  const outOfStock = book.stock <= 0

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
        {book.cover_image ? (
          <img
            src={book.cover_image}
            alt={book.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl">📚</div>
        )}

        <span className="absolute left-2 top-2 max-w-[70%] truncate rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-slate-700 shadow sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
          {book.category}
        </span>

        {outOfStock && (
          <span className="absolute bottom-2 right-2 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold text-white sm:bottom-auto sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
            Out of stock
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 sm:text-base" title={book.title}>
          {book.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-slate-500 sm:text-sm">{book.author}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 sm:pt-4">
          <span className="text-base font-bold text-[#a0391d] sm:text-lg">
            ₹{Number(book.price).toFixed(0)}
          </span>

          {/* Small on mobile, normal size from tablet up */}
          <button
            type="button"
            onClick={() => onAddToCart(book)}
            disabled={outOfStock}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#a0391d] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#862f17] disabled:cursor-not-allowed disabled:bg-slate-300 sm:px-4 sm:py-2 sm:text-sm"
          >
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
