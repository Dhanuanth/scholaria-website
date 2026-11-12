'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--brand)' }}>
            scholaria
          </span>
          <span className="text-xs font-semibold text-gray-400 tracking-widest uppercase">
            eduzone
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-[var(--brand)] transition-colors">Home</Link>
          <Link href="/programmes" className="text-sm font-medium text-gray-600 hover:text-[var(--brand)] transition-colors">Programmes</Link>
          <Link href="/contact" className="text-sm font-medium text-white px-4 py-2 rounded-full transition-colors" style={{ background: 'var(--brand)' }}>
            Contact Us
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-gray-700 transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-700 transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-700 transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/programmes" className="block text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>Programmes</Link>
          <Link href="/contact" className="block text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>Contact Us</Link>
        </div>
      )}
    </nav>
  )
}
