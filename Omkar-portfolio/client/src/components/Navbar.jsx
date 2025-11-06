import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Education', href: '#education' },
  { name: 'Work', href: '#work' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const { colors, isDark } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // IntersectionObserver for active link
  useEffect(() => {
    const sections = navLinks.map(l => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive('#' + entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[92%] max-w-6xl transition-all duration-300 ${
        scrolled ? 'backdrop-blur-lg bg-white/6 shadow-lg' : 'bg-transparent'
      } rounded-xl border border-transparent`}
      style={{ borderColor: scrolled ? colors.border : 'transparent' }}
      role="navigation"
      aria-label="Main Navigation"
    >
      <nav className="flex items-center justify-between px-4 md:px-6 py-3">
        {/* Logo / Brand */}
        <button
          onClick={() => scrollTo('#home')}
          className="flex items-center gap-3 focus:outline-none"
          aria-label="Go to home"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
            style={{ backgroundColor: colors.cardBg, color: colors.primary }}
          >
            OB
          </div>

          <span className="hidden sm:inline-block font-semibold text-lg" style={{ color: colors.text }}>
            Omkar Bahirat
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="relative py-1 px-2 text-sm font-medium focus:outline-none"
              aria-current={active === link.href ? 'page' : undefined}
            >
              <span style={{ color: active === link.href ? colors.primary : colors.text }}>
                {link.name}
              </span>

              {/* animated underline */}
              <span
                className={`absolute left-0 right-0 h-0.5 bottom-0 transition-all duration-300 origin-left ${
                  active === link.href ? 'scale-x-100' : 'scale-x-0'
                }`}
                style={{ backgroundColor: colors.primary }}
              />
            </button>
          ))}

          {/* theme is fixed to dark (toggle removed) */}
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          {/* theme is fixed to dark (toggle removed) */}

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="p-2"
            style={{ color: colors.text }}
          >
            <FiMenu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0"
            style={{ background: isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.6)' }}
            onClick={() => setMobileOpen(false)}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="ml-auto w-3/4 max-w-xs h-full p-6"
            style={{ backgroundColor: colors.cardBg, borderLeft: `1px solid ${colors.border}` }}
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ backgroundColor: colors.primary, color: colors.background }}>
                  OB
                </div>
                <div style={{ color: colors.text }} className="font-semibold">Omkar Bahirat</div>
              </div>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
                <FiX size={22} style={{ color: colors.text }} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-3 px-2 text-lg font-medium rounded-md"
                  style={{ color: active === link.href ? colors.primary : colors.text }}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
