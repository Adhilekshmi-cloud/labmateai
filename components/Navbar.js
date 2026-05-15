'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/upload', label: 'Upload', icon: '📄' },
  { href: '/experiments', label: 'Experiments', icon: '🔬' },
  { href: '/practice', label: 'Practice', icon: '✏️' },
  { href: '/viva', label: 'Viva', icon: '🎤' },
  { href: '/hardware', label: 'Hardware', icon: '🔌' },
  { href: '/revision', label: 'Revision', icon: '📋' },
  { href: '/exam', label: 'Exam', icon: '⏱️' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 no-underline">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
              🧪
            </div>
            <span className="text-lg font-bold text-text-primary">
              Lab<span className="text-primary-light">Mate</span> AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline
                    ${active ? 'text-primary-light' : 'text-text-secondary hover:text-text-primary hover:bg-white/5'}`}>
                  <span className="mr-1.5">{link.icon}</span>
                  {link.label}
                  {active && (
                    <motion.div layoutId="activeNav"
                      className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen
                ? <path d="M6 6l12 12M6 18L18 6" />
                : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(6,6,17,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(link => {
                const active = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium no-underline transition-colors
                      ${active ? 'text-primary-light bg-primary/10' : 'text-text-secondary hover:text-text-primary hover:bg-white/5'}`}>
                    <span className="mr-2">{link.icon}</span>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
