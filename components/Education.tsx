'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";

const education = [
  {
    school: "Madan Mohan Malaviya University Of Technology",
    degree: "B.Tech, Information Technology",
    score: "9.04 CGPA",
    period: "2023 – 2027",
    place: "Gorakhpur, India",
    img: "/education/mmmut.png",
    accent: "#22d3ee",
    accentSoft: "rgba(34,211,238,0.07)",
    accentBorder: "rgba(34,211,238,0.2)",
    tag: "Current",
  },
  {
    school: "Shree Mahaprabhu Public School",
    degree: "Class 8 – 12",
    score: "92%",
    period: "2018 – 2023",
    place: "Prayagraj, India",
    img: "/education/smpps.png",
    accent: "#a78bfa",
    accentSoft: "rgba(167,139,250,0.07)",
    accentBorder: "rgba(167,139,250,0.2)",
    tag: "Senior Secondary",
  },
  {
    school: "Rudra Prayag Vidya Mandir",
    degree: "Nursery – Class 7",
    score: "96%",
    period: "2010 – 2018",
    place: "Prayagraj, India",
    img: "/education/rpvm.jpg",
    accent: "#34d399",
    accentSoft: "rgba(52,211,153,0.07)",
    accentBorder: "rgba(52,211,153,0.2)",
    tag: "Primary",
  },
];

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .edu-root { font-family: 'DM Sans', sans-serif; }

        .edu-timeline-track {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 1px;
          top: 0; bottom: 0;
          background: rgba(255,255,255,0.05);
        }

        .edu-timeline-fill {
          position: absolute;
          top: 0; left: 0; right: 0;
          background: linear-gradient(to bottom, #22d3ee, #a78bfa, #34d399);
          border-radius: 99px;
        }

        .edu-dot {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 46px; height: 46px;
          border-radius: 50%;
          z-index: 10;
          overflow: hidden;
          border: 2px solid;
          background: #05080f;
          transition: box-shadow 0.3s ease;
          flex-shrink: 0;
        }

        .edu-dot img { width: 100%; height: 100%; object-fit: cover; }

        .edu-connector {
          position: absolute;
          top: 38px;
          height: 1px;
          background: rgba(255,255,255,0.05);
          z-index: 0;
          width: calc(50% - 44px);
        }

        .edu-connector.left  { right: 50%; }
        .edu-connector.right { left: 50%; }

        .edu-card {
          background: rgba(8,12,24,0.7);
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.06);
          padding: 22px 24px;
          backdrop-filter: blur(16px);
          transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
          position: relative;
          overflow: hidden;
        }

        .edu-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent, #22d3ee), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .edu-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent-border, rgba(34,211,238,0.25));
          box-shadow: 0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px var(--accent-border, rgba(34,211,238,0.15));
        }

        .edu-card:hover::before { opacity: 1; }

        .edu-logo {
          width: 44px; height: 44px;
          border-radius: 10px;
          object-fit: cover;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          flex-shrink: 0;
        }

        .edu-tag {
          display: inline-flex;
          align-items: center;
          padding: 2px 9px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          border: 1px solid;
          width: fit-content;
        }

        .score-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
        }

        .meta-row {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: #334155;
        }

        /* Mobile: left-aligned single column */
        @media (max-width: 768px) {
          .edu-timeline-track { left: 20px !important; transform: none !important; }
          .edu-dot             { left: 20px !important; transform: translateX(-50%) !important; }
          .edu-connector       { display: none !important; }
          .edu-row             { justify-content: flex-end !important; padding-left: 52px !important; }
          .edu-card-wrap       { width: 100% !important; margin: 0 !important; }
        }
      `}</style>

      <section className="edu-root py-24 px-0 max-w-5xl mx-auto">

        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#22d3ee', fontWeight: 500, marginBottom: 10 }}>
            Academic Journey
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
            Education
          </h2>
          <div style={{ width: 44, height: 2, borderRadius: 99, background: 'linear-gradient(90deg, #22d3ee, #a78bfa)' }} />
        </div>

        {/* Timeline */}
        <div ref={containerRef} style={{ position: 'relative', paddingBottom: 40 }}>

          {/* Animated fill track */}
          <div className="edu-timeline-track">
            <TimelineFill scrollYProgress={scrollYProgress} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
            {education.map((edu, i) => (
              <EduRow key={i} edu={edu} index={i} />
            ))}
          </div>
        </div>

      </section>
    </>
  );
}

function TimelineFill({ scrollYProgress }: { scrollYProgress: any }) {
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return <motion.div className="edu-timeline-fill" style={{ height }} />;
}

function EduRow({ edu, index }: { edu: typeof education[0]; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="edu-row"
      style={{ position: 'relative', display: 'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end' }}
    >
      {/* Center dot with logo */}
      <div
        className="edu-dot"
        style={{
          top: 16,
          borderColor: edu.accent,
          boxShadow: `0 0 14px ${edu.accentSoft}, 0 0 0 4px ${edu.accentSoft}`,
        }}
      >
        <img src={edu.img} alt={edu.school} />
      </div>

      {/* Connector */}
      <div className={`edu-connector ${isLeft ? 'left' : 'right'}`} />

      {/* Card */}
      <div
        className="edu-card-wrap"
        style={{ width: '44%', [isLeft ? 'marginRight' : 'marginLeft']: 'auto' }}
      >
        <div
          className="edu-card"
          style={{
            ['--accent' as string]: edu.accent,
            ['--accent-border' as string]: edu.accentBorder,
          } as React.CSSProperties}
        >
          {/* Top stripe */}
          <div style={{
            position: 'absolute', top: 0, left: 20, right: 20, height: 1,
            background: `linear-gradient(90deg, transparent, ${edu.accent}40, transparent)`,
          }} />

          {/* Tag + period row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span
              className="edu-tag"
              style={{ color: edu.accent, borderColor: edu.accentBorder, background: edu.accentSoft }}
            >
              {edu.tag}
            </span>
            <span className="meta-row">
              <GraduationCap size={11} style={{ color: '#334155' }} />
              {edu.period}
            </span>
          </div>

          {/* Header row */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
            <img src={edu.img} alt={edu.school} className="edu-logo" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 14, fontWeight: 700,
                color: '#f1f5f9', lineHeight: 1.4,
                marginBottom: 4,
              }}>
                {edu.school}
              </h3>
              <p style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>{edu.degree}</p>
              <span className="meta-row">
                <MapPin size={10} />
                {edu.place}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.04)', marginBottom: 14 }} />

          {/* Score */}
          <div
            className="score-badge"
            style={{ background: edu.accentSoft, border: `1px solid ${edu.accentBorder}`, color: edu.accent }}
          >
            <Award size={13} />
            {edu.score}
          </div>
        </div>
      </div>
    </motion.div>
  );
}