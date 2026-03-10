"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

interface SkillItem {
  name: string;
  image: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  skills: SkillItem[];
}

const SKILLS: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "⬡",
    accent: "#22d3ee",
    accentSoft: "rgba(34,211,238,0.07)",
    accentBorder: "rgba(34,211,238,0.2)",
    skills: [
      { name: "React",       image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
      { name: "Next.js",     image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" },
      { name: "HTML",        image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" },
      { name: "CSS",         image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" },
      { name: "JavaScript",  image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
      { name: "Chart.js",    image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/chartjs/chartjs-original.svg" },
      { name: "Tailwind CSS",image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNhoXisDruJMDAq3Ltd-wuaMW2lGxck9wAKw&s" },
      { name: "Bootstrap",   image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg" },
    ],
  },
  {
    title: "Backend",
    icon: "⬡",
    accent: "#a78bfa",
    accentSoft: "rgba(167,139,250,0.07)",
    accentBorder: "rgba(167,139,250,0.2)",
    skills: [
      { name: "Node.js",  image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg" },
      { name: "Express",  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGScgsIN-gekJYVULQc1hSAhtsy-YFT1CBGw&s" },
      { name: "MongoDB",  image: "https://www.opc-router.de/wp-content/uploads/2021/03/mongodb_thumbnail.png" },
      { name: "Python",   image: "https://img.freepik.com/premium-vector/python-icon_1181510-14.jpg?semt=ais_rp_50_assets&w=740&q=80" },
      { name: "MySQL",    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4IokUK_q9_KX4HUiZjSRuF8JE6Fz1umKwg3KK5Ezff80SSjxmRQzkFiU&s" },
      { name: "Postman",  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJwbzJZ69SSTLQe8ySIgIMMB68JLukoIkJfQ&s" },
      { name: "JWT",      image: "https://www.jwt.io/_next/static/media/jwt-flower.f20616b0.png" },
      { name: "Render",   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMIODBf5allzSEzI3BUWBqvOBcQNKj5b9fg&s" },
    ],
  },
  {
    title: "Programming",
    icon: "⬡",
    accent: "#34d399",
    accentSoft: "rgba(52,211,153,0.07)",
    accentBorder: "rgba(52,211,153,0.2)",
    skills: [
      { name: "C++", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-plain.svg" },
      { name: "DSA", image: "https://media.geeksforgeeks.org/wp-content/uploads/20240213174747/dsa-new.webp" },
      { name: "C",   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOTzDlDyUcimsuO9mGl7x1yorMx6ugw4a7KQ&s" },
    ],
  },
  {
    title: "CS Fundamentals",
    icon: "⬡",
    accent: "#fb923c",
    accentSoft: "rgba(251,146,60,0.07)",
    accentBorder: "rgba(251,146,60,0.2)",
    skills: [
      { name: "OOPS", image: "https://as2.ftcdn.net/jpg/02/45/49/65/1000_F_245496592_My2fQhKYdm1k4JRdYVtyJtuEHOBZxOXA.jpg" },
      { name: "OS",   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS2VBPGCYNAxYlxOELR3SMGH9sxzgOvOaEzw&s" },
      { name: "DBMS", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmV1o2ZS-Eov0D2s0L4BOJsHbBQWZ45B1LOnM4kKzuX7dnPxTuXgYsqJE&s" },
      { name: "CN",   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2DnvVsf8mQ4NBLWkQKnphVxs3ouaS4gTgdQ&s" },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const active = SKILLS[activeTab];

  return (
    <SectionWrapper id="skills" delay={0.3}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .skills-root { font-family: 'DM Sans', sans-serif; }

        /* Tab button */
        .skill-tab {
          position: relative;
          padding: 9px 20px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          border: 1px solid rgba(255,255,255,0.07);
          color: #475569;
          background: transparent;
          cursor: pointer;
          transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;
          white-space: nowrap;
          letter-spacing: 0.02em;
        }

        .skill-tab:hover {
          color: #94a3b8;
          border-color: rgba(255,255,255,0.12);
        }

        .skill-tab.active {
          color: #f1f5f9;
          border-color: transparent;
        }

        /* Skill chip */
        .skill-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(8,12,24,0.6);
          font-size: 13px;
          font-weight: 400;
          color: #94a3b8;
          transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
          cursor: default;
          backdrop-filter: blur(8px);
        }

        .skill-chip:hover {
          color: #e2e8f0;
          transform: translateY(-2px);
        }

        .skill-chip img {
          width: 20px; height: 20px;
          border-radius: 4px;
          object-fit: contain;
          flex-shrink: 0;
        }

        /* Grid panel */
        .skills-panel {
          background: rgba(8,12,24,0.5);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 20px;
          padding: 32px;
          backdrop-filter: blur(20px);
          min-height: 280px;
        }

        @media (max-width: 640px) {
          .skills-panel { padding: 20px 16px; }
          .skill-tab { padding: 7px 14px; font-size: 12px; }
          .skill-chip { padding: 8px 11px; font-size: 12px; }
        }
      `}</style>

      <div className="skills-root max-w-4xl mx-auto px-0 py-8">

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7c3aed', fontWeight: 500, marginBottom: 10 }}>
            What I work with
          </p>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #e2e8f0 0%, #67e8f9 50%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 12,
            lineHeight: 1.1,
          }}>
            Skills
          </h2>
          <div style={{ width: 44, height: 2, borderRadius: 99, background: 'linear-gradient(90deg, #7c3aed, #22d3ee)' }} />
        </div>

        {/* Tab bar */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {SKILLS.map((cat, i) => (
            <button
              key={i}
              className={`skill-tab${activeTab === i ? ' active' : ''}`}
              onClick={() => setActiveTab(i)}
              style={activeTab === i ? {
                background: cat.accentSoft,
                borderColor: cat.accentBorder,
                color: cat.accent,
              } : {}}
            >
              {activeTab === i && (
                <span style={{
                  display: 'inline-block', width: 6, height: 6, borderRadius: '50%',
                  background: cat.accent, marginRight: 7, verticalAlign: 'middle',
                }} />
              )}
              {cat.title}
            </button>
          ))}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="skills-panel"
              style={{
                borderColor: active.accentBorder,
                boxShadow: `0 0 0 1px ${active.accentBorder}, 0 20px 60px rgba(0,0,0,0.3)`,
              }}
            >
              {/* Panel header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: active.accent,
                  boxShadow: `0 0 8px ${active.accent}`,
                }} />
                <p style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 13, fontWeight: 700,
                  color: active.accent,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}>
                  {active.title}
                </p>
                <span style={{ fontSize: 11, color: '#1e293b', marginLeft: 4 }}>
                  {active.skills.length} skills
                </span>
              </div>

              {/* Chips grid */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {active.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="skill-chip"
                    style={{
                      ['--chip-accent' as string]: active.accent,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = active.accentBorder;
                      (e.currentTarget as HTMLElement).style.background = active.accentSoft;
                      (e.currentTarget as HTMLElement).style.color = active.accent;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${active.accentSoft}`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)';
                      (e.currentTarget as HTMLElement).style.background = 'rgba(8,12,24,0.6)';
                      (e.currentTarget as HTMLElement).style.color = '#94a3b8';
                      (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                    }}
                  >
                    <img src={skill.image} alt={skill.name} />
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom category dots (mobile quick nav) */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
          {SKILLS.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              style={{
                width: activeTab === i ? 20 : 6,
                height: 6,
                borderRadius: 99,
                border: 'none',
                background: activeTab === i ? cat.accent : 'rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
            />
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}