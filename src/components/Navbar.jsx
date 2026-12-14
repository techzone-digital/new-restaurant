import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-[#1B3B2B] border-b-2 border-[#1B3B2B] pb-1'
        : 'text-[#5C3A21] hover:text-[#1B3B2B]'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `block py-2.5 px-3 rounded-lg text-base font-medium transition-colors duration-200 ${
      isActive
        ? 'bg-[#1B3B2B] text-[#FDFBF7]'
        : 'text-[#5C3A21] hover:bg-[#F5EFE6]'
    }`

  return (
    <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#E8DFD3]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="font-serif text-2xl font-bold tracking-tight text-[#1B3B2B] flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#8B5E3C]" />
          Olive &amp; Oak
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <a
            href="#about"
            className="text-sm font-medium tracking-wide text-[#5C3A21] hover:text-[#1B3B2B] transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#services"
            className="text-sm font-medium tracking-wide text-[#5C3A21] hover:text-[#1B3B2B] transition-colors duration-200"
          >
            Services
          </a>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
          <Link
            to="/contact"
            className="ml-2 px-5 py-2 rounded-full bg-[#1B3B2B] text-[#FDFBF7] text-sm font-medium hover:bg-[#2D5A43] transition-colors duration-200 shadow-sm"
          >
            Reserve / Inquire
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-[#5C3A21] hover:bg-[#F5EFE6] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#FDFBF7] border-b border-[#E8DFD3] px-4 pt-2 pb-4 space-y-1">
          <NavLink
            to="/"
            className={mobileLinkClass}
            end
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <a
            href="#about"
            className="block py-2.5 px-3 rounded-lg text-base font-medium text-[#5C3A21] hover:bg-[#F5EFE6] transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#services"
            className="block py-2.5 px-3 rounded-lg text-base font-medium text-[#5C3A21] hover:bg-[#F5EFE6] transition-colors duration-200"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>
          <NavLink
            to="/contact"
            className={mobileLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </header>
  )
}

