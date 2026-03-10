'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home',       href: '#home'       },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Education',  href: '#education'  },
  { label: 'Contact',    href: '#contact'    },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState('home');
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* Scroll → shadow + active section highlight */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = NAV_LINKS.map(l => l.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const openMenu  = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  const handleLinkClick = (id: string) => {
    setActive(id);
    closeMenu();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');

        .nav-root { font-family: 'DM Sans', sans-serif; }

        .nav-logo-text {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 17px;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 0%, #c4b5fd 50%, #22d3ee 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-pill {
          position: relative;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          color: #475569;
          text-decoration: none;
          transition: color 0.2s ease;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        .nav-pill:hover  { color: #e2e8f0; }
        .nav-pill.active { color: #f1f5f9; }

        .nav-dot {
          position: absolute;
          bottom: 2px; left: 50%;
          transform: translateX(-50%);
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #a78bfa;
        }

        .nav-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 8px 20px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          color: #fff;
          text-decoration: none;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 2px 16px rgba(124,58,237,0.3);
          border: none;
          cursor: pointer;
        }
        .nav-cta::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, #06b6d4, #7c3aed);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 6px 24px rgba(124,58,237,0.45); }
        .nav-cta:hover::before { opacity: 1; }
        .nav-cta span { position: relative; z-index: 1; }

        .hamburger-btn {
          display: flex; align-items: center; justify-content: center;
          width: 38px; height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: #94a3b8;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
          /* CRITICAL: prevent any event bubbling issues */
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        .hamburger-btn:hover {
          background: rgba(167,139,250,0.1);
          border-color: rgba(167,139,250,0.3);
          color: #c4b5fd;
        }

        /* Drawer backdrop */
        .drawer-backdrop {
          position: fixed; inset: 0;
          z-index: 998;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          cursor: pointer;
        }

        /* Drawer panel */
        .drawer-panel {
          position: fixed;
          bottom: 0; left: 0; right: 0;
          z-index: 999;
          background: rgba(8,12,24,0.98);
          border-top: 1px solid rgba(255,255,255,0.07);
          border-radius: 24px 24px 0 0;
          padding: 12px 24px 48px;
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }

        .drawer-handle {
          width: 36px; height: 4px;
          border-radius: 99px;
          background: rgba(255,255,255,0.1);
          margin: 0 auto 20px;
        }

        .drawer-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          text-decoration: none;
          font-size: 17px;
          font-weight: 500;
          color: #475569;
          transition: color 0.2s;
          -webkit-tap-highlight-color: transparent;
        }
        .drawer-link:hover,
        .drawer-link.active { color: #f1f5f9; }

        .drawer-num {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #1e293b;
          transition: color 0.2s;
        }
        .drawer-link.active .drawer-num { color: #a78bfa; }

        .drawer-cta {
          display: block;
          width: 100%;
          margin-top: 24px;
          padding: 15px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          color: #fff;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.06em;
          cursor: pointer;
          text-align: center;
          text-decoration: none;
          box-shadow: 0 4px 20px rgba(124,58,237,0.3);
          -webkit-tap-highlight-color: transparent;
        }

        @media (min-width: 768px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>

      {/* ══ NAVBAR ══ */}
      <nav
        className="nav-root"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 50,
          background: scrolled ? 'rgba(5,8,15,0.9)' : 'rgba(5,8,15,0.4)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.3)' : 'none',
          transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>

            {/* Logo */}
            <a href="#home" onClick={() => handleLinkClick('home')}
               style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.15))',
                border: '1px solid rgba(167,139,250,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14,
                  background: 'linear-gradient(135deg, #c4b5fd, #22d3ee)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>A</span>
              </div>
              <span className="nav-logo-text">Ayushi.folio</span>
            </a>

            {/* Desktop nav links */}
            <div style={{ display: 'none' }} className="md:flex items-center" >
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {NAV_LINKS.map(({ label, href }) => {
                  const id = href.slice(1);
                  return (
                    <a
                      key={id}
                      href={href}
                      className={`nav-pill${active === id ? ' active' : ''}`}
                      onClick={() => handleLinkClick(id)}
                    >
                      {label}
                      {active === id && (
                        <motion.span
                          className="nav-dot"
                          layoutId="nav-dot"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right: CTA + hamburger */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <a href="#contact" className="nav-cta"
                 style={{ display: 'none' }}
                 onClick={() => handleLinkClick('contact')}>
                <span>Get In Touch</span>
              </a>

              {/* Hamburger — simple, no ref needed */}
              <button
                type="button"
                className="hamburger-btn"
                onClick={openMenu}
                aria-label="Open navigation menu"
              >
                <Menu size={18} />
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Desktop nav & CTA via Tailwind (rendered in flow, not in the flex above) */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav  { display: flex !important; }
          .desktop-cta  { display: inline-flex !important; }
        }
      `}</style>

      {/* ══ MOBILE DRAWER ══ — completely separate from navbar DOM */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop — clicking it closes the drawer */}
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={closeMenu}
            />

            {/* Panel */}
            <motion.div
              className="drawer-panel"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            >
              {/* Handle */}
              <div className="drawer-handle" />

              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: 11, color: '#334155',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                }}>Navigation</span>
                <button
                  type="button"
                  onClick={closeMenu}
                  style={{
                    width: 32, height: 32, borderRadius: 8, cursor: 'pointer',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#475569',
                  }}
                >
                  <X size={15} />
                </button>
              </div>

              {/* Links */}
              {NAV_LINKS.map(({ label, href }, i) => {
                const id = href.slice(1);
                return (
                  <motion.a
                    key={id}
                    href={href}
                    className={`drawer-link${active === id ? ' active' : ''}`}
                    onClick={() => handleLinkClick(id)}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.28, ease: 'easeOut' }}
                  >
                    <span>{label}</span>
                    <span className="drawer-num">0{i + 1}</span>
                  </motion.a>
                );
              })}

              {/* CTA */}
              <motion.a
                href="#contact"
                className="drawer-cta"
                onClick={() => handleLinkClick('contact')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.3, ease: 'easeOut' }}
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}