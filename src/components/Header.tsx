import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link to="/" className="text-base font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) =>
            onHome ? (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-ink-soft hover:bg-black/5 hover:text-ink"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                to={`/${link.href}`}
                className="rounded-md px-3 py-2 text-sm text-ink-soft hover:bg-black/5 hover:text-ink"
              >
                {link.label}
              </Link>
            ),
          )}
          <a
            href={`mailto:${profile.email}`}
            className="ml-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-accent-strong"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line px-5 py-3 md:hidden">
          {navLinks.map((link) =>
            onHome ? (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-base text-ink-soft hover:bg-black/5"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                to={`/${link.href}`}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2.5 text-base text-ink-soft hover:bg-black/5"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  )
}
