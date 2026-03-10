'use client';

import { useState, useEffect, useRef } from 'react';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Project';
import Contact from '@/components/Contact';
import Education from '@/components/Education';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const SECTIONS = [
  { id: 'hero',       Component: Hero,       py: '120px 0 80px' },
  { id: 'experience', Component: Experience, py: '80px 0' },
  { id: 'skills',     Component: Skills,     py: '80px 0' },
  { id: 'projects',   Component: Projects,   py: '80px 0' },
  { id: 'education',  Component: Education,  py: '80px 0' },
  { id: 'contact',    Component: Contact,    py: '80px 0 40px' },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background: #05080f;
          color: #e2e8f0;
          font-family: 'DM Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* Subtle grid background */
        .page-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            linear-gradient(rgba(34,211,238,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.025) 1px, transparent 1px);
          background-size: 72px 72px;
        }

        /* Radial glow blobs */
        .glow-blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
        }

        .glow-1 {
          width: 600px; height: 600px;
          top: -180px; left: -180px;
          background: radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%);
        }

        .glow-2 {
          width: 500px; height: 500px;
          bottom: 20%; right: -160px;
          background: radial-gradient(circle, rgba(34,211,238,0.09) 0%, transparent 70%);
        }

        .glow-3 {
          width: 400px; height: 400px;
          top: 55%; left: 30%;
          background: radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%);
        }

        /* Section divider */
        .section-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05) 30%, rgba(255,255,255,0.05) 70%, transparent);
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #7c3aed, #22d3ee);
          border-radius: 99px;
        }

        /* Page wrapper */
        .page-wrapper {
          position: relative;
          z-index: 1;
          min-height: 100vh;
        }

        /* Center container */
        .center-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 32px;
        }

        @media (max-width: 768px) {
          .center-container { padding: 0 20px; }
        }
      `}</style>

      {/* Ambient background */}
      <div className="page-bg" />
      <div className="glow-blob glow-1" />
      <div className="glow-blob glow-2" />
      <div className="glow-blob glow-3" />

      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      <div className="page-wrapper">
        {/* Sticky Navbar */}
        <div style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          background: 'rgba(5,8,15,0.7)',
        }}>
          <div className="center-container">
            <Navbar />
          </div>
        </div>

        {/* Sections */}
        <div className="center-container">
          {SECTIONS.map(({ id, Component, py }, i) => (
            <div key={id}>
              <section
                id={id}
                style={{ padding: py }}
              >
                <FadeSection delay={i === 0 ? 200 : 0}>
                  <Component />
                </FadeSection>
              </section>
              {i < SECTIONS.length - 1 && <div className="section-divider" />}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}