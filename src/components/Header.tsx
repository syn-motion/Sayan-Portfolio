'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a] transition-transform duration-500 ease-in-out font-inter"
      >
        {/* Top border */}
        <div className="h-px bg-[var(--color-border)]" />

        <div className="site-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left — Name */}
            <a href="#" className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--color-text)]">
              Sayan Halder
            </a>

            {/* Center — Nav (desktop) */}
            <nav className="hidden md:flex items-center gap-8">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="link-underline text-xs tracking-[0.06em] uppercase text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Right — Info (desktop) */}
            <div className="hidden md:flex items-center gap-6">
              <span className="text-[0.625rem] tracking-[0.08em] uppercase text-[var(--color-text-dim)]">
                India
              </span>
              <a
                href="https://cal.com/sayanhldr/visual-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-[0.625rem] py-2 px-4"
              >
                Available for work
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden flex flex-col gap-[5px] cursor-pointer z-50 p-2 -mr-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--color-text)]"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-[var(--color-text)]"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-[var(--color-text)]"
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>

        {/* Bottom border */}
        <div className="h-px bg-[var(--color-border)]" />
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center px-8"
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                className="block text-4xl font-playfair tracking-tight text-[var(--color-white)] mb-12 text-center"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-[240px]"
            >
              <a href="https://cal.com/sayanhldr/visual-consultation" target="_blank" rel="noopener noreferrer" className="btn-outline text-[0.625rem] py-3 px-6 w-full justify-center text-center">
                Available for work
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
