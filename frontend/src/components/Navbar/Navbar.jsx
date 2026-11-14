import React from 'react'
import './Navbar.css'

const links = [
  { label: 'Home', page: 'home' },
  { label: 'Books', page: 'books' },
  { label: 'Categories', page: 'categories' },
  { label: 'Deals', page: 'deals' },
]

function Navbar({ onNavigate = () => {} }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#f7f7ff]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
        {/* Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer"
          aria-label="BookBasket home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#a0391d] text-white shadow-sm">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2" />
              <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H19" />
            </svg>
          </span>
          <span className="text-2xl font-bold text-slate-900" style={{ fontFamily: 'Momo Trust Display' }}>
            BookBasket
          24</span>
        </button>

        {/* Links */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => onNavigate(link.page)}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[#a0391d]/10 hover:text-[#a0391d]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Search */}
        <form
          role="search"
          className="hidden flex-1 max-w-sm items-center overflow-hidden rounded-full border border-slate-300 bg-white shadow-sm transition focus-within:border-[#a0391d] focus-within:ring-2 focus-within:ring-[#a0391d]/20 lg:flex"
        >
          <input
            type="search"
            placeholder="Search books, authors..."
            aria-label="Search books"
            className="w-full bg-transparent px-4 py-2 text-sm outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            aria-label="Search"
            className="cursor-pointer bg-[#a0391d] px-4 py-2.5 text-white transition-colors hover:bg-[#862f17]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Cart"
            onClick={() => onNavigate('cart')}
            className="cursor-pointer rounded-full p-2 text-slate-700 transition-colors hover:bg-[#a0391d]/10 hover:text-[#a0391d]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
              <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="cursor-pointer rounded-full bg-[#a0391d] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17]"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
