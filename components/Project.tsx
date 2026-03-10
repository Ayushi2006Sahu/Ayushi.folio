'use client';

import React, { useState } from "react";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  image: string;
  category: "web" | "ai";
}

const PROJECTS: Project[] = [
  {
    id: "mockAi",
    title: "InterviewSense",
    description: "AI-powered mock interview platform that generates 100+ dynamic technical questions to help developers ace real interview scenarios.",
    techStack: ["Next.js", "React", "Tailwind", "MongoDB", "Node.js"],
    githubUrl: "https://github.com/Ayushi2006Sahu/MOCK_AI_INTERVIEW",
    image: "/education/Front_Page.png",
    category: "web",
  },
  {
    id: "studyPlanner",
    title: "IntelliPlan",
    description: "AI-driven study planning platform generating personalized schedules based on user goals and learning preferences.",
    techStack: ["MERN Stack", "React.js", "Tailwind", "MongoDB", "Groq API"],
    githubUrl: "https://github.com/Ayushi2006Sahu/Ai_Study_Planner",
    image: "/education/study.png",
    category: "web",
  },
  {
    id: "satellite",
    title: "Satellite Health Monitor",
    description: "AI-based system analyzing telemetry data to predict and prevent satellite failures, enhancing mission reliability.",
    techStack: ["Next.js", "React", "Tailwind", "MongoDB", "Node.js"],
    githubUrl: "https://github.com/Ayushi2006Sahu/AI_Satellite_HealthMonitoring",
    image: "/education/satelliteh.png",
    category: "ai",
  },
  {
    id: "creditcard",
    title: "Fraud Detection System",
    description: "Real-time credit card fraud detection analyzing transaction patterns to flag and prevent fraudulent activities.",
    techStack: ["Next.js", "React", "Tailwind", "MongoDB", "Node.js"],
    githubUrl: "https://github.com/Ayushi2006Sahu/Detection-of-Fraudulent-Transactions-in-Credit-Card-Systems",
    image: "/education/creditcard.png",
    category: "ai",
  },
  {
    id: "travel",
    title: "Wanderlust",
    description: "Full-featured travel planning web app to discover, search, and book stays and experiences around the world.",
    techStack: ["React", "Tailwind", "MongoDB", "Node.js", "Express"],
    githubUrl: "https://github.com/Ayushi2006Sahu/Airbnb",
    image: "/education/wanderlust.png",
    category: "web",
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Dev" },
  { key: "ai",  label: "AI & ML" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-0 max-w-5xl mx-auto">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .proj-root { font-family: 'DM Sans', sans-serif; }

        /* Filter tabs */
        .filter-tab {
          padding: 8px 22px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          border: 1px solid rgba(255,255,255,0.07);
          color: #475569;
          background: transparent;
          cursor: pointer;
          transition: all 0.22s ease;
          letter-spacing: 0.03em;
          position: relative;
        }

        .filter-tab:hover { color: #94a3b8; border-color: rgba(255,255,255,0.12); }

        .filter-tab.active-web  { background: rgba(34,211,238,0.08);  border-color: rgba(34,211,238,0.3);  color: #67e8f9; }
        .filter-tab.active-ai   { background: rgba(167,139,250,0.08); border-color: rgba(167,139,250,0.3); color: #c4b5fd; }
        .filter-tab.active-all  { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.15); color: #e2e8f0; }

        /* Card */
        .proj-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(8,12,24,0.7);
          border: 1px solid rgba(255,255,255,0.06);
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
          display: flex;
          flex-direction: column;
          backdrop-filter: blur(12px);
        }

        .proj-card:hover {
          transform: translateY(-4px);
        }

        .proj-card.web:hover {
          border-color: rgba(34,211,238,0.3);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(34,211,238,0.15);
        }

        .proj-card.ai:hover {
          border-color: rgba(167,139,250,0.3);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(167,139,250,0.15);
        }

        /* Image container */
        .proj-img-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 16/9;
        }

        .proj-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.4s ease;
          filter: brightness(0.8) saturate(0.85);
        }

        .proj-card:hover .proj-img-wrap img {
          transform: scale(1.06);
          filter: brightness(0.65) saturate(0.7);
        }

        /* Category pill on image */
        .cat-pill {
          position: absolute;
          top: 12px; left: 12px;
          padding: 3px 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          backdrop-filter: blur(8px);
          z-index: 2;
        }

        .cat-pill.web { background: rgba(34,211,238,0.15); border: 1px solid rgba(34,211,238,0.3); color: #67e8f9; }
        .cat-pill.ai  { background: rgba(167,139,250,0.15); border: 1px solid rgba(167,139,250,0.3); color: #c4b5fd; }

        /* GitHub icon button on image (appears on hover) */
        .proj-github-icon {
          position: absolute;
          top: 12px; right: 12px;
          width: 32px; height: 32px;
          border-radius: 8px;
          background: rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          color: #94a3b8;
          text-decoration: none;
          opacity: 0;
          transform: scale(0.85);
          transition: opacity 0.25s, transform 0.25s, background 0.2s;
          backdrop-filter: blur(8px);
          z-index: 2;
        }

        .proj-card:hover .proj-github-icon {
          opacity: 1;
          transform: scale(1);
        }

        .proj-github-icon:hover {
          background: rgba(255,255,255,0.12);
          color: #f1f5f9;
        }

        /* Card body */
        .proj-body {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }

        /* Tech chips */
        .tech-chip {
          padding: 3px 9px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 500;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #64748b;
          white-space: nowrap;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }

        .proj-card.web:hover .tech-chip { border-color: rgba(34,211,238,0.15); color: #94a3b8; }
        .proj-card.ai:hover  .tech-chip { border-color: rgba(167,139,250,0.15); color: #94a3b8; }

        /* CTA row */
        .proj-cta {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 500;
          text-decoration: none;
          transition: gap 0.2s ease, color 0.2s;
          margin-top: auto;
          padding-top: 4px;
        }

        .proj-card.web .proj-cta { color: #22d3ee; }
        .proj-card.ai  .proj-cta { color: #a78bfa; }

        .proj-cta:hover { gap: 10px; }

        /* Grid */
        .proj-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        @media (max-width: 900px) {
          .proj-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 540px) {
          .proj-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="proj-root">

        {/* Header */}
        <div style={{ marginBottom: 44 }}>
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7c3aed', fontWeight: 500, marginBottom: 10 }}>
            Portfolio
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              background: 'linear-gradient(135deg, #e2e8f0 0%, #67e8f9 50%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0,
            }}>
              Featured Projects
            </h2>

            {/* Filter tabs inline with title on desktop */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {FILTERS.map(({ key, label }) => {
                const isActive = filter === key;
                const activeClass = isActive ? `active-${key}` : '';
                return (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`filter-tab ${activeClass}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ width: 44, height: 2, borderRadius: 99, background: 'linear-gradient(90deg, #7c3aed, #22d3ee)', marginTop: 14 }} />
        </div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="proj-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#334155', fontSize: 14 }}>
            No projects in this category yet.
          </div>
        )}

      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isAI = project.category === "ai";
  const accent = isAI ? "#a78bfa" : "#22d3ee";
  const accentSoft = isAI ? "rgba(167,139,250,0.1)" : "rgba(34,211,238,0.1)";

  return (
    <div className={`proj-card ${project.category}`}>

      {/* Image */}
      <div className="proj-img-wrap">
        <img src={project.image} alt={project.title} />

        {/* Category pill */}
        <span className={`cat-pill ${project.category}`}>
          {project.category === "web" ? "Web Dev" : "AI & ML"}
        </span>

        {/* GitHub icon on hover */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="proj-github-icon"
          title="View on GitHub"
        >
          <Github size={15} />
        </a>

        {/* Bottom gradient fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 60,
          background: 'linear-gradient(to top, rgba(8,12,24,0.9), transparent)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Body */}
      <div className="proj-body">

        {/* Title */}
        <h3 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 15,
          fontWeight: 700,
          color: '#f1f5f9',
          lineHeight: 1.35,
          margin: 0,
        }}>
          {project.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 12.5,
          color: '#475569',
          lineHeight: 1.7,
          margin: 0,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {project.description}
        </p>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-chip">{tech}</span>
          ))}
          {project.techStack.length > 4 && (
            <span className="tech-chip">+{project.techStack.length - 4}</span>
          )}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.04)' }} />

        {/* CTA */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="proj-cta"
        >
          <Github size={13} />
          View on GitHub
          <ArrowUpRight size={12} style={{ marginLeft: 'auto' }} />
        </a>

      </div>
    </div>
  );
}