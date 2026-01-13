'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'Events' },
    { href: '/schedule', label: 'Schedule' },
    { href: '/sponsors', label: 'Sponsors' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-rvu-black/95 backdrop-blur-sm border-b border-rvu-gold/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="text-xl md:text-2xl font-display font-bold text-rvu-gold">
            RVU Fest
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-rvu-muted-gold hover:text-rvu-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-rvu-gold/20">
              <Link
                href="/login"
                className="px-4 py-2 text-rvu-gold border border-rvu-gold/50 rounded hover:bg-rvu-gold/10 transition-colors text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-rvu-gold text-rvu-black font-semibold rounded hover:bg-rvu-muted-gold transition-colors text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-rvu-gold p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-rvu-gold/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-medium text-rvu-muted-gold hover:text-rvu-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-rvu-gold/20 space-y-3">
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center px-4 py-2 text-rvu-gold border border-rvu-gold/50 rounded hover:bg-rvu-gold/10 transition-colors text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center px-4 py-2 bg-rvu-gold text-rvu-black font-semibold rounded hover:bg-rvu-muted-gold transition-colors text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
