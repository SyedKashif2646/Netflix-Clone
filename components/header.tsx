"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Bell, User, Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 gradient-fade">
      <nav className="flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span className="text-3xl font-black text-accent">NETFLIX</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/browse" className="hover:text-accent transition-colors">
            Browse
          </Link>
          <Link href="/" className="hover:text-accent transition-colors">
            New & Popular
          </Link>
          <Link href="/watchlist" className="hover:text-accent transition-colors">
            My List
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="hover:text-accent transition-colors"
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          <button className="hover:text-accent transition-colors relative" aria-label="Notifications">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          <button className="hover:text-accent transition-colors" aria-label="Account">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
              <User size={18} className="text-background" />
            </div>
          </button>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      {searchOpen && (
        <div className="px-4 md:px-8 pb-4">
          <input
            type="text"
            placeholder="Search movies and shows..."
            className="w-full px-4 py-2 bg-secondary rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            autoFocus
          />
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card/95 border-t border-border">
          <div className="flex flex-col gap-4 px-4 py-4">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/browse" className="hover:text-accent transition-colors">
              Browse
            </Link>
            <Link href="/new" className="hover:text-accent transition-colors">
              New & Popular
            </Link>
            <Link href="/watchlist" className="hover:text-accent transition-colors">
              My List
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
