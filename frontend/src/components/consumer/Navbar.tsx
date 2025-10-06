'use client';

import Link from 'next/link';
import { useCartStore, useAuthStore } from '@/lib/store';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { getTotalItems } = useCartStore();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-light tracking-[0.2em] uppercase">
            COLLECTIVE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link href="/products" className="text-sm tracking-widest uppercase text-neutral-600 hover:text-primary transition-colors">
              Shop
            </Link>
            <Link href="/categories" className="text-sm tracking-widest uppercase text-neutral-600 hover:text-primary transition-colors">
              Collections
            </Link>
            {user && (
              <Link href="/orders" className="text-sm tracking-widest uppercase text-neutral-600 hover:text-primary transition-colors">
                Orders
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <Link href="/search" className="hover:opacity-60 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>

            {user ? (
              <div className="relative group">
                <button className="hover:opacity-60 transition-opacity">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                <div className="absolute right-0 mt-4 w-48 bg-white border border-neutral-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link href="/profile" className="block px-6 py-3 text-sm hover:bg-neutral-50 transition-colors">
                    Profile
                  </Link>
                  {user.role === 'admin' && (
                    <Link href="/admin" className="block px-6 py-3 text-sm hover:bg-neutral-50 transition-colors">
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={logout} className="block w-full text-left px-6 py-3 text-sm hover:bg-neutral-50 transition-colors">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link href="/auth/login" className="hover:opacity-60 transition-opacity">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            )}

            <Link href="/cart" className="relative hover:opacity-60 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-light">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-neutral-200 bg-white"
          >
            <div className="px-4 py-6 space-y-4">
              <Link href="/products" className="block py-2 text-sm tracking-widest uppercase text-neutral-600">
                Shop
              </Link>
              <Link href="/categories" className="block py-2 text-sm tracking-widest uppercase text-neutral-600">
                Collections
              </Link>
              {user && (
                <Link href="/orders" className="block py-2 text-sm tracking-widest uppercase text-neutral-600">
                  Orders
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
