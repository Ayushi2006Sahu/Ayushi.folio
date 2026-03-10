'use client';

import React, { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Instagram, User, MessageSquare, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import emailjs from '@emailjs/browser';

// ─── Replace these with your EmailJS credentials ───────────────────────────
const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;   // e.g. 'abcDEFghiJKL'
// ───────────────────────────────────────────────────────────────────────────

const SOCIAL_LINKS = [
  { id: 'github',    icon: Github,    href: 'https://github.com/Ayushi2006Sahu',                      label: 'GitHub'    },
  { id: 'linkedin',  icon: Linkedin,  href: 'https://www.linkedin.com/in/ayushi-sahu-419921294/',     label: 'LinkedIn'  },
  { id: 'twitter',   icon: Twitter,   href: 'https://twitter.com',                                     label: 'Twitter'   },
  { id: 'instagram', icon: Instagram, href: 'https://instagram.com',                                   label: 'Instagram' },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('loading');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          message:      form.message,
          reply_to:     form.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);

    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const isLoading = status === 'loading';

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .contact-root { font-family: 'DM Sans', sans-serif; }

        .form-card {
          background: rgba(10,14,28,0.75);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 18px;
          padding: 36px 32px;
          backdrop-filter: blur(16px);
          max-width: 480px;
          margin: 0 auto;
          box-shadow: 0 24px 60px rgba(0,0,0,0.4);
        }

        @media (max-width: 540px) {
          .form-card { padding: 24px 18px; }
        }

        .form-field { position: relative; }

        .form-input {
          width: 100%;
          background: rgba(6,10,22,0.85);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 11px;
          padding: 13px 16px 13px 42px;
          color: #e2e8f0;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s, box-shadow 0.25s;
          box-sizing: border-box;
          resize: none;
        }

        .form-input::placeholder { color: #2d3f55; }

        .form-input:focus {
          border-color: rgba(167,139,250,0.4);
          box-shadow: 0 0 0 3px rgba(167,139,250,0.07);
        }

        .form-input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .field-icon {
          position: absolute;
          left: 14px; top: 50%;
          transform: translateY(-50%);
          color: #2d3f55;
          transition: color 0.2s;
          pointer-events: none;
        }

        .field-icon.top-align { top: 14px; transform: none; }
        .form-field:focus-within .field-icon { color: #a78bfa; }

        .send-btn {
          width: 100%;
          padding: 14px;
          border-radius: 11px;
          border: none;
          cursor: pointer;
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #fff;
          background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(139,92,246,0.3);
        }

        .send-btn:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(139,92,246,0.4);
        }

        .send-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        .send-btn.success-btn {
          background: linear-gradient(135deg, #059669, #10b981);
          box-shadow: 0 4px 20px rgba(16,185,129,0.3);
        }

        .send-btn.error-btn {
          background: linear-gradient(135deg, #dc2626, #ef4444);
          box-shadow: 0 4px 20px rgba(239,68,68,0.3);
        }

        /* Toast notification */
        .toast {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 999;
          padding: 12px 20px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 13px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          backdrop-filter: blur(16px);
          white-space: nowrap;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }

        .toast.success {
          background: rgba(5,150,105,0.18);
          border: 1px solid rgba(16,185,129,0.3);
          color: #6ee7b7;
        }

        .toast.error {
          background: rgba(220,38,38,0.15);
          border: 1px solid rgba(239,68,68,0.3);
          color: #fca5a5;
        }

        .social-icon-btn {
          display: flex; align-items: center; justify-content: center;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #475569;
          transition: color 0.2s, background 0.2s, border-color 0.2s, transform 0.2s;
          text-decoration: none;
        }

        .social-icon-btn:hover {
          color: #a78bfa;
          background: rgba(167,139,250,0.1);
          border-color: rgba(167,139,250,0.3);
          transform: translateY(-2px);
        }

        .divider-line {
          width: 44px; height: 2px; border-radius: 99px;
          background: linear-gradient(90deg, #7c3aed, #22d3ee);
          margin: 12px auto 0;
        }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.8s linear infinite; }
      `}</style>

      <SectionWrapper id="contact" delay={0.3}>
        <div className="contact-root relative py-24 px-6 max-w-2xl mx-auto text-center">

          {/* Heading */}
          <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7c3aed', fontWeight: 500, marginBottom: 10 }}>
            Contact
          </p>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #e2e8f0 0%, #c4b5fd 60%, #67e8f9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 10,
          }}>
            Get in Touch
          </h2>
          <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.7, marginBottom: 4 }}>
            Send me a message — I'll get back to you soon!
          </p>
          <div className="divider-line" style={{ marginBottom: 36 }} />

          {/* Form Card */}
          <div className="form-card">
            <p style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 17, fontWeight: 700,
              color: '#e2e8f0', textAlign: 'left', marginBottom: 20,
            }}>
              Send a Message
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

              {/* Name */}
              <div className="form-field">
                <input
                  className="form-input"
                  type="text" name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <span className="field-icon"><User size={15} /></span>
              </div>

              {/* Email */}
              <div className="form-field">
                <input
                  className="form-input"
                  type="email" name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <span className="field-icon"><Mail size={15} /></span>
              </div>

              {/* Message */}
              <div className="form-field">
                <textarea
                  className="form-input"
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <span className="field-icon top-align"><MessageSquare size={15} /></span>
              </div>

              {/* Submit button */}
              <button
                className={`send-btn${status === 'success' ? ' success-btn' : status === 'error' ? ' error-btn' : ''}`}
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {status === 'loading' && <Loader2 size={15} className="spin" />}
                {status === 'success' && <CheckCircle size={15} />}
                {status === 'error'   && <AlertCircle size={15} />}
                {status === 'idle'    && <Send size={14} />}

                {status === 'loading' ? 'Sending...'       :
                 status === 'success' ? 'Message Sent!'    :
                 status === 'error'   ? 'Failed — Retry'   :
                 'Send Message'}
              </button>

            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Toast */}
      {status === 'success' && (
        <div className="toast success">
          <CheckCircle size={15} />
          Message sent! I'll reply soon 🎉
        </div>
      )}
      {status === 'error' && (
        <div className="toast error">
          <AlertCircle size={15} />
          {!form.name || !form.email || !form.message
            ? 'Please fill all fields.'
            : 'Something went wrong. Try again.'}
        </div>
      )}

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: 32, paddingBottom: 28,
        textAlign: 'center',
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#a78bfa', marginBottom: 16 }}>
          Ayushi Sahu
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap' }}>
          {['Skills', 'Experience', 'Projects', 'Education'].map(item => (
            <a
              key={item} href={`#${item.toLowerCase()}`}
              style={{ fontSize: 13, color: '#475569', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#cbd5e1')}
              onMouseLeave={e => (e.currentTarget.style.color = '#475569')}
            >
              {item}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 24 }}>
          {SOCIAL_LINKS.map(s => {
            const Icon = s.icon;
            return (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label={s.label}>
                <Icon size={15} />
              </a>
            );
          })}
        </div>
        <p style={{ color: '#1e293b', fontSize: 12 }}>© 2026 Ayushi Sahu. All rights reserved.</p>
      </footer>
    </>
  );
}