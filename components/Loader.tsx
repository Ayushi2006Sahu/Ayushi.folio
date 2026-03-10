'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete?: () => void;
}

const LETTERS = ['A', 'y', 'u', 's', 'h', 'i'];

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase]       = useState<'entering' | 'holding' | 'exiting'>('entering');
  const [progress, setProgress] = useState(0);
  const [visible, setVisible]   = useState(true);

  /* Progress ticker */
  useEffect(() => {
    const start = performance.now();
    const duration = 2800;
    let raf: number;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // Ease the progress: fast at first, slows near end
      const eased = 1 - Math.pow(1 - p, 2.4);
      setProgress(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* Phase transitions */
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('holding'), 2200);
    const t2 = setTimeout(() => setPhase('exiting'), 3000);
    const t3 = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3700);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            background: '#05080f',
            fontFamily: "'DM Sans', sans-serif",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
        >
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&display=swap');
          `}</style>

          {/* ── Ambient blobs ── */}
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            <motion.div
              style={{
                position: 'absolute',
                width: 500, height: 500,
                borderRadius: '50%',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              style={{
                position: 'absolute',
                width: 320, height: 320,
                borderRadius: '50%',
                top: '35%', left: '60%',
                background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
              animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </div>

          {/* ── Outer ring ── */}
          <div style={{ position: 'relative', width: 160, height: 160, marginBottom: 48 }}>

            {/* Spinning conic ring */}
            <motion.div
              style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #7c3aed, #06b6d4, #a78bfa, transparent 75%)',
                padding: 2,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <div style={{
                width: '100%', height: '100%',
                borderRadius: '50%',
                background: '#05080f',
              }} />
            </motion.div>

            {/* Static outer ring */}
            <div style={{
              position: 'absolute', inset: 0,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.04)',
            }} />

            {/* Inner circle */}
            <div style={{
              position: 'absolute', inset: 10,
              borderRadius: '50%',
              background: 'rgba(124,58,237,0.06)',
              border: '1px solid rgba(167,139,250,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* Initials */}
              <motion.span
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 38,
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #c4b5fd, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '-0.04em',
                }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              >
                AS
              </motion.span>
            </div>

            {/* Progress arc overlay — SVG */}
            <svg
              style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
              width="160" height="160"
              viewBox="0 0 160 160"
            >
              {/* Track */}
              <circle cx="80" cy="80" r="74" fill="none"
                stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              {/* Fill */}
              <motion.circle
                cx="80" cy="80" r="74" fill="none"
                stroke="url(#arcGrad)" strokeWidth="2"
                strokeLinecap="round"
                style={{ strokeDasharray: 465 }}
                initial={{ strokeDashoffset: 465 }}
                animate={{ strokeDashoffset: 465 - (465 * progress / 100) }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
              <defs>
                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>

          </div>

          {/* ── Name ── */}
          <div style={{ display: 'flex', gap: 1, marginBottom: 20, overflow: 'hidden' }}>
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(28px, 6vw, 40px)',
                  letterSpacing: '-0.02em',
                  background: 'linear-gradient(135deg, #f1f5f9 0%, #c4b5fd 60%, #22d3ee 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline-block',
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
              >
                {letter}
              </motion.span>
            ))}
            {/* Last name initial */}
            <motion.span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 6vw, 40px)',
                letterSpacing: '-0.02em',
                color: 'rgba(255,255,255,0.15)',
                display: 'inline-block',
                marginLeft: 10,
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5, ease: 'easeOut' }}
            >
              .folio
            </motion.span>
          </div>

          {/* ── Tagline ── */}
          <motion.p
            style={{
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#334185',
              marginBottom: 36,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            Portfolio · 2026
          </motion.p>

          {/* ── Progress bar + counter ── */}
          <motion.div
            style={{ width: 200 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {/* Counter */}
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 8,
            }}>
              <span style={{ fontSize: 10, letterSpacing: '0.1em', color: '#1e293b', textTransform: 'uppercase' }}>
                Loading
              </span>
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 12, fontWeight: 700,
                color: '#a98bfa',
              }}>
                {progress}%
              </span>
            </div>

            {/* Track */}
            <div style={{
              width: '100%', height: 2,
              borderRadius: 99,
              background: 'rgba(255,255,255,0.05)',
              overflow: 'hidden',
            }}>
              {/* Fill */}
              <motion.div
                style={{
                  height: '100%',
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                  boxShadow: '0 0 8px rgba(124,58,237,0.6)',
                }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>
          </motion.div>

          {/* ── Dot row ── */}
          <motion.div
            style={{ display: 'flex', gap: 6, marginTop: 28 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                style={{
                  width: 4, height: 4, borderRadius: '50%',
                  background: '#334155',
                }}
                animate={{ background: ['#334155', '#a78bfa', '#334155'] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}