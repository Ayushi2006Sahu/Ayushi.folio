'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Mentee",
    company: "Codess.Cafe",
    date: "Sep 2024 – Present",
    location: "Remote",
    img: "/experience/codesscafe.png",
    desc: "Pro-bono mentorship for collegiate women in tech helping them unlock their potential through guided development and problem solving sessions.",
    skills: ["Guidance", "Development", "Problem Solving"],
    accent: "#22d3ee",
    accentSoft: "rgba(34,211,238,0.08)",
    accentBorder: "rgba(34,211,238,0.2)",
  },
  {
    role: "Software Engineer Intern",
    company: "Thinkers Corporation",
    date: "Sep 2025 – Nov 2025",
    location: "Remote",
    img: "/experience/thinkers_ab.webp",
    desc: "Built reusable React components and optimized application performance across the stack, collaborating closely with product and backend teams.",
    skills: ["React", "REST API", "Git", "Node.js", "MongoDB", "Express.js"],
    accent: "#a78bfa",
    accentSoft: "rgba(167,139,250,0.08)",
    accentBorder: "rgba(167,139,250,0.2)",
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .exp-root { font-family: 'DM Sans', sans-serif; }

        /* Timeline line */
        .timeline-track {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 1px;
          top: 0; bottom: 0;
          background: rgba(255,255,255,0.05);
          overflow: hidden;
        }

        .timeline-fill {
          position: absolute;
          top: 0; left: 0; right: 0;
          background: linear-gradient(to bottom, #7c3aed, #22d3ee);
          border-radius: 99px;
        }

        /* Center dot */
        .timeline-dot {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 14px; height: 14px;
          border-radius: 50%;
          border: 2px solid;
          background: #05080f;
          z-index: 10;
          transition: box-shadow 0.3s ease;
        }

        /* Connector line (card to center) */
        .connector {
          position: absolute;
          top: 28px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08));
          z-index: 0;
          width: calc(50% - 40px);
        }

        .connector.left  { right: 50%; left: auto; background: linear-gradient(270deg, transparent, rgba(255,255,255,0.08)); }
        .connector.right { left: 50%; }

        /* Experience card */
        .exp-card {
          background: rgba(8,12,24,0.7);
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.06);
          padding: 24px;
          backdrop-filter: blur(16px);
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .exp-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent, #a78bfa), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .exp-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent-border, rgba(167,139,250,0.25));
          box-shadow: 0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px var(--accent-border, rgba(167,139,250,0.15));
        }

        .exp-card:hover::before { opacity: 1; }

        .exp-logo {
          width: 48px; height: 48px;
          border-radius: 12px;
          object-fit: cover;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          flex-shrink: 0;
        }

        .skill-chip {
          padding: 3px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          background: var(--accent-soft, rgba(167,139,250,0.08));
          border: 1px solid var(--accent-border, rgba(167,139,250,0.2));
          color: var(--accent, #a78bfa);
          white-space: nowrap;
          transition: background 0.2s, transform 0.2s;
        }

        .skill-chip:hover {
          transform: translateY(-1px);
          background: var(--accent-soft-hover, rgba(167,139,250,0.15));
        }

        .meta-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: #334155;
          font-weight: 400;
        }

        /* Mobile: single column left-aligned timeline */
        @media (max-width: 768px) {
          .timeline-track { left: 20px !important; transform: none !important; }
          .timeline-dot   { left: 20px !important; transform: translateX(-50%) !important; }
          .connector       { display: none !important; }
          .exp-row         { justify-content: flex-end !important; padding-left: 48px !important; }
          .exp-card-wrap   { width: 100% !important; margin: 0 !important; }
        }
      `}</style>

      <section className="exp-root py-24 px-0 max-w-5xl mx-auto">

        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7c3aed', fontWeight: 500, marginBottom: 10 }}>
            Career
          </p>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            background: 'linear-gradient(135deg, #e2e8f0 0%, #67e8f9 50%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 12,
          }}>
            Experience
          </h2>
          <div style={{ width: 44, height: 2, borderRadius: 99, background: 'linear-gradient(90deg, #7c3aed, #22d3ee)' }} />
        </div>

        {/* Timeline */}
        <div ref={containerRef} style={{ position: 'relative', paddingBottom: 40 }}>

          {/* Track + animated fill */}
          <div className="timeline-track">
            <TimelineFill scrollYProgress={scrollYProgress} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
            {experiences.map((exp, i) => (
              <ExperienceRow key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>

      </section>
    </>
  );
}

function TimelineFill({ scrollYProgress }: { scrollYProgress: any }) {
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return <motion.div className="timeline-fill" style={{ height }} />;
}

function ExperienceRow({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="exp-row"
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: isLeft ? 'flex-start' : 'flex-end',
      }}
    >
      {/* Center dot */}
      <div
        className="timeline-dot"
        style={{
          top: 24,
          borderColor: exp.accent,
          boxShadow: `0 0 12px ${exp.accentSoft}, 0 0 0 4px ${exp.accentSoft}`,
        }}
      />

      {/* Connector line */}
      <div className={`connector ${isLeft ? 'left' : 'right'}`} style={{ top: 30 }} />

      {/* Card */}
      <div
        className="exp-card-wrap"
        style={{ width: '44%', [isLeft ? 'marginRight' : 'marginLeft']: 'auto' }}
      >
        <div
          className="exp-card"
          style={{
            ['--accent' as string]: exp.accent,
            ['--accent-soft' as string]: exp.accentSoft,
            ['--accent-soft-hover' as string]: exp.accentSoft.replace('0.08', '0.15'),
            ['--accent-border' as string]: exp.accentBorder,
          } as React.CSSProperties}
        >
          {/* Card top accent stripe */}
          <div style={{
            position: 'absolute', top: 0, left: 20, right: 20, height: 1,
            background: `linear-gradient(90deg, transparent, ${exp.accent}40, transparent)`,
          }} />

          {/* Header row */}
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
            <img src={exp.img} alt={exp.company} className="exp-logo" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 15, fontWeight: 700,
                color: '#f1f5f9', marginBottom: 2,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {exp.role}
              </h3>
              <p style={{ fontSize: 13, fontWeight: 500, color: exp.accent, marginBottom: 6 }}>
                {exp.company}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span className="meta-pill">
                  <Calendar size={10} />
                  {exp.date}
                </span>
                <span className="meta-pill">
                  <MapPin size={10} />
                  {exp.location}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.04)', marginBottom: 14 }} />

          {/* Description */}
          <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.75, marginBottom: 16 }}>
            {exp.desc}
          </p>

          {/* Skills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {exp.skills.map((skill, i) => (
              <span key={i} className="skill-chip">{skill}</span>
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}