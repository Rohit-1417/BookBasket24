import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link, NavLink, useNavigate } from 'react-router-dom'

// Menu for normal users and visitors
const userLinks = [
  { label: 'Home', path: '/' },
  { label: 'Books', path: '/books' },
  { label: 'Categories', path: '/categories' },
]

// Menu for admin users
const adminLinks = [
  { label: 'Dashboard', path: '/admin/dashboard' },
  { label: 'Add Book', path: '/admin/add-book' },
  { label: 'Manage Books', path: '/admin/books' },
  { label: 'Users', path: '/admin/users' },
  { label: 'Orders', path: '/admin/orders' },
]

// Read the logged-in user saved by the login page
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user')) || null
  } catch {
    return null
  }
}

function Navbar() {
  const [user, setUser] = useState(getUser)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  // Update the navbar when the user logs in or out
  useEffect(() => {
    const updateUser = () => setUser(getUser())
    window.addEventListener('authChanged', updateUser)
    window.addEventListener('storage', updateUser)
    return () => {
      window.removeEventListener('authChanged', updateUser)
      window.removeEventListener('storage', updateUser)
    }
  }, [])

  const isAdmin = user?.role === 'admin'
  const links = isAdmin ? adminLinks : userLinks
  const userName = user?.username || 'User'

  const handleSearch = (e) => {
    e.preventDefault()
    const text = search.trim()
    if (!text) return
    navigate(`/books?search=${encodeURIComponent(text)}`)
    setMenuOpen(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    window.dispatchEvent(new Event('authChanged'))
    setMenuOpen(false)
    navigate('/login')
  }

  const linkStyle = ({ isActive }) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#a0391d]/10 text-[#a0391d]'
        : 'text-slate-600 hover:bg-[#a0391d]/10 hover:text-[#a0391d]'
    }`

  // Search bar is shared by desktop and mobile
  const searchForm = (
    <form
      role="search"
      onSubmit={handleSearch}
      className="flex w-full items-center overflow-hidden rounded-full border border-slate-300 bg-white shadow-sm transition focus-within:border-[#a0391d] focus-within:ring-2 focus-within:ring-[#a0391d]/20"
    >
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search books, authors..."
        aria-label="Search books"
        className="w-full bg-transparent px-4 py-1.5 text-sm outline-none placeholder:text-slate-400"
      />
      <button
        type="submit"
        aria-label="Search"
        className="m-1 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#a0391d] text-white transition-colors hover:bg-[#862f17]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </button>
    </form>
  )

  return (
    // Floating navbar: space from the top and sides, rounded corners
    <header className="sticky top-4 z-50 mx-[20px] mt-4 rounded-2xl border border-slate-200/70 bg-[#f7f7ff]/90 shadow-md backdrop-blur-md md:rounded-full">
      <div className="flex w-full items-center justify-between gap-4 px-4 py-1 md:px-6">
        {/* Logo */}
        <Link to={isAdmin ? '/admin/dashboard' : '/'} aria-label="BookBasket home" className="shrink-0">
          <img src={logo} alt="BookBasket" className="h-11 w-auto object-contain md:h-14" />
        </Link>

        {/* Menu links (desktop) */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} end className={linkStyle}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Search (desktop, users only) */}
        {!isAdmin && <div className="hidden max-w-sm flex-1 lg:flex">{searchForm}</div>}

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Cart (users and visitors) */}
          {!isAdmin && (
            <Link
              to="/cart"
              aria-label="Cart"
              className="rounded-full p-2 text-slate-700 transition-colors hover:bg-[#a0391d]/10 hover:text-[#a0391d]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
                <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
              </svg>
            </Link>
          )}

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              {/* Profile */}
              <Link
                to={isAdmin ? '/admin/profile' : '/profile'}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-0.5 pl-0.5 pr-3 transition-colors hover:bg-slate-50"
              >
                {user.profile_image ? (
                  <img src={user.profile_image} alt="" className="h-7 w-7 rounded-full object-cover" />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#a0391d] text-xs font-semibold text-white">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="max-w-[8rem] truncate text-sm font-semibold text-slate-700">
                  {isAdmin ? 'Admin' : userName}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-full border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-full bg-[#a0391d] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#862f17] sm:block"
            >
              Login
            </Link>
          )}

          {/* Menu button (mobile) */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="cursor-pointer rounded-full p-2 text-slate-700 hover:bg-[#a0391d]/10 md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="space-y-3 border-t border-slate-200 px-5 py-4 md:hidden">
          {!isAdmin && searchForm}

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} end onClick={() => setMenuOpen(false)} className={linkStyle}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {user ? (
            <div className="flex gap-2">
              <Link
                to={isAdmin ? '/admin/profile' : '/profile'}
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-full border border-slate-200 bg-white py-2 text-center text-sm font-semibold text-slate-700"
              >
                {isAdmin ? 'Admin profile' : 'Profile'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 cursor-pointer rounded-full border border-red-200 py-2 text-sm font-semibold text-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block rounded-full bg-[#a0391d] py-2 text-center text-sm font-semibold text-white"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar
