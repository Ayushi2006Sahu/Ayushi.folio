"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FileText, ArrowDown, Sparkles } from "lucide-react";
import { ReactTyped } from "react-typed";
import SectionWrapper from "@/components/SectionWrapper";
import Tilt from "react-parallax-tilt";

interface Point {
  x: number; y: number;
  vx: number; vy: number;
  radius: number; opacity: number;
}

const SOCIAL_LINKS = [
  { icon: "leetcode",  href: "https://leetcode.com/u/ayushi26sahu/",              label: "LeetCode"    },
  { icon: "geeks",     href: "https://www.geeksforgeeks.org/profile/ayushi20v5g7", label: "GFG"         },
  { icon: "codechef",  href: "https://www.codechef.com/users/apakr_friends",       label: "CodeChef"    },
  { icon: "git",       href: "https://github.com/Ayushi2006Sahu",                  label: "GitHub"      },
  { icon: "linkedln",  href: "https://linkedin.com/in/ayushi-sahu-419921294/",      label: "LinkedIn"    },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* Particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const pts: Point[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.opacity})`;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const o = pts[j];
          const dx = p.x - o.x, dy = p.y - o.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(139,92,246,${0.12 * (1 - d / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, ease: "easeOut" as const, delay },
  });

  return (
    <SectionWrapper id="home" fullHeight delay={0}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@600;700&family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .hero-root { font-family: 'DM Sans', sans-serif; }

        /* ── Name gradient ── */
        .hero-name {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 0%, #c4b5fd 40%, #22d3ee 80%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Badge ── */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 14px 5px 10px;
          border-radius: 999px;
          border: 1px solid rgba(139,92,246,0.3);
          background: rgba(139,92,246,0.08);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c4b5fd;
        }

        /* ── Resume button ── */
        .resume-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 30px;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          text-decoration: none;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 24px rgba(124,58,237,0.3);
        }

        .resume-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #06b6d4, #7c3aed);
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .resume-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(124,58,237,0.45); }
        .resume-btn:hover::before { opacity: 1; }
        .resume-btn span { position: relative; z-index: 1; display: flex; align-items: center; gap: 10px; }

        /* ── Ghost button ── */
        .ghost-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          color: #94a3b8;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent;
          text-decoration: none;
          transition: border-color 0.25s, color 0.25s, background 0.25s;
        }

        .ghost-btn:hover {
          border-color: rgba(139,92,246,0.4);
          color: #c4b5fd;
          background: rgba(139,92,246,0.06);
        }

        /* ── Social icon ── */
        .social-icon {
          position: relative;
          display: flex; flex-direction: column; align-items: center;
          gap: 6px;
          text-decoration: none;
          transition: transform 0.25s ease;
        }

        .social-icon:hover { transform: translateY(-4px); }

        .social-icon img {
          width: 40px; height: 40px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          padding: 2px;
          transition: border-color 0.25s, box-shadow 0.25s;
          object-fit: cover;
        }

        .social-icon:hover img {
          border-color: rgba(139,92,246,0.5);
          box-shadow: 0 4px 16px rgba(139,92,246,0.25);
        }

        .social-label {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: #334155;
          text-transform: uppercase;
          transition: color 0.2s;
        }

        .social-icon:hover .social-label { color: #c4b5fd; }

        /* ── Profile ring ── */
        .profile-ring {
          position: relative;
          width: 320px; height: 320px;
        }

        @media (max-width: 1024px) {
          .profile-ring { width: 240px; height: 240px; }
        }

        .profile-ring::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, #7c3aed, #06b6d4, #a78bfa, #7c3aed);
          animation: spin-ring 6s linear infinite;
        }

        .profile-ring::after {
          content: '';
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%);
          animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes spin-ring {
          to { transform: rotate(360deg); }
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        .profile-inner {
          position: absolute;
          inset: 3px;
          border-radius: 50%;
          overflow: hidden;
          background: #05080f;
          z-index: 1;
        }

        .profile-inner img {
          width: 100%; height: 100%;
          object-fit: cover;
        }

        /* ── Stat card ── */
        .stat-card {
          position: absolute;
          background: rgba(8,12,24,0.85);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 10px 16px;
          backdrop-filter: blur(12px);
          z-index: 10;
          white-space: nowrap;
        }

        /* ── Typed text wrapper ── */
        .typed-wrapper {
          font-size: clamp(1.1rem, 2.5vw, 1.35rem);
          color: #64748b;
          font-weight: 400;
        }

        .typed-accent {
          font-weight: 600;
          background: linear-gradient(90deg, #c4b5fd, #22d3ee);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Scroll indicator ── */
        .scroll-indicator {
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          color: #334155; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
        }

        .scroll-line {
          width: 1px; height: 40px;
          background: linear-gradient(to bottom, rgba(139,92,246,0.6), transparent);
          animation: scroll-drop 1.8s ease-in-out infinite;
        }

        @keyframes scroll-drop {
          0% { transform: scaleY(0); transform-origin: top; opacity: 1; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: bottom; opacity: 0; }
        }

        /* ── Mobile hero layout ── */
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
          .hero-left { align-items: center !important; }
          .hero-badge { margin: 0 auto; }
          .hero-btns { justify-content: center !important; }
          .hero-socials { justify-content: center !important; }
          .profile-ring { width: 200px !important; height: 200px !important; }
          .mobile-profile-wrap { display: flex; justify-content: center; margin-bottom: 32px; }
          .desktop-profile { display: none !important; }
          .hero-name { font-size: clamp(2.8rem, 12vw, 4.5rem) !important; }
        }

        @media (min-width: 769px) {
          .mobile-profile-wrap { display: none !important; }
        }
      `}</style>

      <div className="hero-root relative min-h-screen flex flex-col justify-center px-0 overflow-hidden">

        {/* Particle canvas */}
        <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

        {/* Mouse spotlight */}
        <motion.div
          className="pointer-events-none fixed inset-0"
          style={{
            background: `radial-gradient(500px circle at ${springX.get()}px ${springY.get()}px, rgba(124,58,237,0.1), transparent 50%)`,
          }}
        />

        <div
          className="hero-grid relative z-10 grid items-center gap-12 md:gap-0"
          style={{ gridTemplateColumns: '1fr 1fr' }}
        >
          {/* ── MOBILE PROFILE (shown above text on mobile) ── */}
          <div className="mobile-profile-wrap">
            <ProfileRing />
          </div>

          {/* ── LEFT ── */}
          <div className="hero-left flex flex-col" style={{ gap: 0 }}>

            {/* Badge */}
            <motion.div {...fadeUp(0.1)}>
              <div className="hero-badge" style={{ marginBottom: 20 }}>
                <Sparkles size={11} />
                Available for opportunities
              </div>
            </motion.div>

            {/* Greeting */}
            <motion.p
              {...fadeUp(0.2)}
              style={{ fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#475569', marginBottom: 8, fontWeight: 500 }}
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              {...fadeUp(0.3)}
              className="hero-name"
              style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', marginBottom: 20 }}
            >
              Ayushi Sahu
            </motion.h1>

            {/* Typed */}
            <motion.div {...fadeUp(0.4)} className="typed-wrapper" style={{ marginBottom: 20 }}>
              I craft{" "}
              <span className="typed-accent">
                <ReactTyped
                  strings={["Full Stack Apps", "AI-Powered Tools", "React Interfaces", "Scalable Systems"]}
                  typeSpeed={55}
                  backSpeed={35}
                  loop
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              {...fadeUp(0.5)}
              style={{ color: '#475569', fontSize: 14.5, lineHeight: 1.8, maxWidth: 440, marginBottom: 32 }}
            >
              Building modern web applications and developer tools with a focus on
              performance, scalability, and refined user experience.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.6)} className="hero-btns" style={{ display: 'flex', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
              <a href="https://drive.google.com/file/d/1PjtuKIioC4LXGgM2ZbCNjYLoVd829wgV/view?usp=sharing" download className="resume-btn">
                <span><FileText size={16} /> View Resume</span>
              </a>
              <a href="#contact" className="ghost-btn">
                Let's Talk
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.7)}>
              <p style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1e293b', marginBottom: 12 }}>
                Find me on
              </p>
              <div className="hero-socials" style={{ display: 'flex', gap: 14 }}>
                {SOCIAL_LINKS.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.08, duration: 0.5 }}
                  >
                    <img src={`/icons/${s.icon}.png`} alt={s.label} />
                    <span className="social-label">{s.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

          </div>

          {/* ── RIGHT (desktop only) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="desktop-profile"
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} scale={1.02}>
              <div style={{ position: 'relative' }}>
                <ProfileRing />

                {/* Floating stat: Projects */}
                <motion.div
                  className="stat-card"
                  style={{ bottom: -10, left: -30 }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                >
                  <p style={{ fontSize: 18, fontWeight: 800, color: '#c4b5fd', fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>15+</p>
                  <p style={{ fontSize: 10, color: '#475569', marginTop: 2, letterSpacing: '0.06em' }}>Projects</p>
                </motion.div>

                {/* Floating stat: Experience */}
                <motion.div
                  className="stat-card"
                  style={{ top: 20, right: -36 }}
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                >
                  <p style={{ fontSize: 18, fontWeight: 800, color: '#67e8f9', fontFamily: "'Syne', sans-serif", lineHeight: 1 }}>2+</p>
                  <p style={{ fontSize: 10, color: '#475569', marginTop: 2, letterSpacing: '0.06em' }}>Years Exp.</p>
                </motion.div>

              </div>
            </Tilt>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="scroll-indicator"
          style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="scroll-line" />
          <span>scroll</span>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}

function ProfileRing() {
  return (
    <div className="profile-ring">
      <div className="profile-inner">
        <img src="/education/linkedln.jpg" alt="Ayushi Sahu" />
      </div>
    </div>
  );

}

