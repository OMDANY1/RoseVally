'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import { Menu, X } from 'lucide-react';

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { href: '#qatif', label: t('nav.qatif') },
    { href: '#strategy', label: t('nav.strategy') },
    { href: '#identity', label: t('nav.identity') },
    { href: '#territories', label: t('nav.territories') },
    { href: '#digital', label: t('nav.digital') },
    { href: '#launch', label: t('nav.launch') },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-warm-white/80 backdrop-blur-xl border-b border-deep-earth/5 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="text-sm font-semibold tracking-[0.25em] text-deep-earth hover:opacity-60 transition-opacity uppercase"
          >
            VALLEY ROSE
          </a>

          {/* Nav Items (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-xs tracking-[0.12em] text-warm-umber hover:text-deep-earth transition-colors relative group py-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rose-dust transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Lang Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang('en')}
                className={`text-[11px] tracking-widest font-medium transition-colors ${
                  lang === 'en' ? 'text-deep-earth' : 'text-stone-mist hover:text-deep-earth'
                }`}
              >
                EN
              </button>
              <span className="text-[9px] text-stone-mist/30">|</span>
              <button
                onClick={() => setLang('ar')}
                className={`text-[11px] tracking-widest font-medium transition-colors ${
                  lang === 'ar' ? 'text-deep-earth' : 'text-stone-mist hover:text-deep-earth'
                }`}
              >
                ع
              </button>
            </div>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-deep-earth hover:opacity-75 transition-opacity"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Slide-out */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-warm-white pt-24 px-6 md:hidden flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col gap-6">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`text-xl tracking-[0.1em] text-deep-earth font-light ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className={`flex flex-col gap-4 border-t border-deep-earth/10 pt-8 ${
              lang === 'ar' ? 'text-right' : 'text-left'
            }`}>
              <p className="text-[10px] uppercase tracking-widest text-stone-mist">
                VALLEY ROSE
              </p>
              <p className="text-xs text-warm-umber font-light">
                Qatif · Eastern Province · Saudi Arabia
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
