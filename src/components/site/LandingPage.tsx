'use client';

import { m } from "motion/react";
import Link from "next/link";
import { CONTACT, CV_PATH, RETRO_PATH, withBasePath } from "@/lib/site";
import { staggerContainer, scaleIn } from "@/lib/motionVariants";
import IntroName from "./IntroName";
import ThemeToggle from "./ThemeToggle";

const socialLinks = [
  {
    icon: "fab fa-github",
    url: "https://github.com/YoussefRajeh",
    label: "GitHub"
  },
  {
    icon: "fab fa-linkedin-in",
    url: "https://linkedin.com/in/youssefrajeh",
    label: "LinkedIn"
  },
  {
    icon: "fab fa-whatsapp",
    url: "https://wa.me/15483884360",
    label: "WhatsApp"
  },
  {
    icon: "fas fa-envelope",
    url: "mailto:youssefrrajeh@gmail.com",
    label: "Email"
  }
];

/**
 * - route:    a page of this app, navigated client-side with <Link>
 * - document: a standalone page (static app in /public, or a route with its
 *             own global stylesheet like /retro) that needs a full page load
 * - external: a site hosted elsewhere, opened in a new tab
 */
type HubLinkKind = "route" | "document" | "external";

const otherProjects: { label: string; href: string; kind: HubLinkKind }[] = [
  { label: "Retro Desktop (Win95)", href: RETRO_PATH, kind: "document" },
  { label: "SQL 3D Odyssey", href: "/3D/", kind: "document" },
  { label: "Data Structures Reference", href: "/data-structures/", kind: "route" },
  { label: "IPTV App", href: "https://iptv-two-silk.vercel.app/", kind: "external" },
  { label: "Millionaire Game", href: "/millionaire/", kind: "document" },
  { label: "Nagham", href: "/nagham/", kind: "document" },
];

const LandingPage = () => {
  return (
    <section id="home" className="hub-hero">
      <div className="hub-theme-toggle">
        <ThemeToggle />
      </div>

      <style>{`
        /* The landing page is one fixed screen: the document itself never scrolls.
           (body's min-height: 100vh is taller than the visible area on phones while
           the browser toolbar shows, which used to leave a short scroll.) */
        html:has(.hub-hero),
        body:has(.hub-hero) {
          height: 100%;
          min-height: 0;
          overflow: hidden;
          overscroll-behavior: none;
        }

        .hub-hero {
          position: fixed;
          inset: 0;
          /* Never scrolls when the content fits (every normal screen). Only if a
             tiny screen can't fit it, the hero scrolls so nothing is unreachable. */
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: clamp(20px, 4vh, 40px) 20px clamp(16px, 3vh, 24px);
          text-align: center;
          box-sizing: border-box;
        }
        .hub-hero::-webkit-scrollbar { display: none; }

        .hub-theme-toggle {
          position: absolute;
          top: 20px;
          right: 20px;
          z-index: 3;
        }

        .hub-hero-container {
          width: min(560px, 100%);
          margin: auto 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hub-avatar-wrapper {
          width: clamp(72px, min(16vw, 15vh), 120px);
          height: clamp(72px, min(16vw, 15vh), 120px);
          border-radius: 50%;
          overflow: hidden;
          border: 1px solid var(--border-strong);
          margin-bottom: clamp(10px, 2.4vh, 24px);
        }

        .hub-avatar-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          display: block;
        }

        .hub-eyebrow {
          font-family: var(--font-jetbrains), monospace;
          font-size: clamp(0.72rem, 1.4vw, 0.8rem);
          color: var(--text-faint);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: clamp(8px, 1.4vh, 14px);
          font-weight: 500;
        }

        .hub-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 30px;
          background: var(--accent);
          color: var(--on-accent);
          border-radius: 6px;
          font-family: var(--font-hanken), sans-serif;
          font-weight: 600;
          font-size: clamp(0.9rem, 1.6vw, 0.98rem);
          text-decoration: none;
          transition: background 0.15s ease;
        }
        .hub-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: clamp(14px, 3vh, 32px);
        }
        .hub-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border: 1px solid var(--border-strong);
          border-radius: 6px;
          color: var(--text);
          font-family: var(--font-hanken), sans-serif;
          font-weight: 600;
          font-size: clamp(0.9rem, 1.6vw, 0.98rem);
          text-decoration: none;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        .hub-cta-secondary:hover {
          border-color: var(--text-faint);
          background: var(--surface);
        }
        .hub-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 clamp(12px, 2.4vh, 24px);
          font-family: var(--font-jetbrains), monospace;
          font-size: 0.78rem;
          color: var(--text-dim);
        }
        .hub-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 3px rgb(34 197 94 / 0.18);
        }

        .hub-cta:hover {
          background: var(--accent-strong);
        }

        .hub-cta i {
          font-size: 0.8rem;
          transition: transform 0.15s ease;
        }

        .hub-cta:hover i {
          transform: translateX(2px);
        }

        .hub-more {
          margin-bottom: clamp(14px, 3vh, 32px);
        }

        .hub-more-label {
          display: block;
          font-family: var(--font-jetbrains), monospace;
          font-size: 0.68rem;
          color: var(--text-faint);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 10px;
        }

        .hub-more-links {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 0.82rem;
        }

        .hub-more-link {
          display: inline-flex;
          align-items: center;
          padding: 5px 12px;
          border: 1px solid var(--border-strong);
          border-radius: 999px;
          font-size: 0.76rem;
          color: var(--text-dim);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
        }

        .hub-more-link:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--surface);
        }

        .hub-socials {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .hub-social-btn {
          width: clamp(36px, 6.5vw, 40px);
          height: clamp(36px, 6.5vw, 40px);
          border-radius: 6px;
          background: transparent;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-faint);
          font-size: clamp(0.88rem, 1.7vw, 1rem);
          text-decoration: none;
          transition: color 0.15s ease, border-color 0.15s ease;
        }

        .hub-social-btn:hover {
          color: var(--text);
          border-color: var(--border-strong);
        }

        .hub-copyright {
          font-family: var(--font-jetbrains), monospace;
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.02em;
          z-index: 2;
        }

        /* phones: bigger photo, smaller buttons below the logo */
        @media (max-width: 600px) {
          .hub-avatar-wrapper {
            width: clamp(96px, min(28vw, 16vh), 128px);
            height: clamp(96px, min(28vw, 16vh), 128px);
          }
          .hub-actions { gap: 10px; }
          .hub-cta { padding: 10px 20px; font-size: 0.84rem; }
          .hub-cta-secondary { padding: 9px 16px; font-size: 0.84rem; }
          .hub-status { font-size: 0.72rem; }
          .hub-more-links { gap: 6px; }
          .hub-more-link { padding: 4px 10px; font-size: 0.7rem; }
          .hub-socials { gap: 8px; }
          .hub-social-btn { width: 32px; height: 32px; font-size: 0.82rem; }
        }

        /* short screens (small phones, short laptop windows): tighten the
           vertical spacing so everything still fits on one screen */
        @media (max-height: 700px) {
          .hub-hero { padding-top: 16px; padding-bottom: 12px; }
          .hub-avatar-wrapper {
            width: clamp(56px, 13vh, 96px);
            height: clamp(56px, 13vh, 96px);
            margin-bottom: 8px;
          }
          .hub-eyebrow { margin-bottom: 6px; }
          .hub-status { margin-bottom: 10px; }
          .hub-actions { margin-bottom: 12px; }
          .hub-more { margin-bottom: 12px; }
          .hub-more-label { margin-bottom: 6px; }
        }

        /* very short screens (old small phones, phones in landscape): drop the decorative extras */
        @media (max-height: 600px) {
          .hub-eyebrow, .hub-more-label { display: none; }
        }
        @media (max-height: 600px) and (max-width: 600px) {
          .hub-avatar-wrapper { width: 44px; height: 44px; }
          .hub-status { margin-bottom: 6px; }
        }
        @media (max-height: 480px) {
          .hub-hero { padding-top: 8px; padding-bottom: 6px; }
          .hub-avatar-wrapper { display: none; }
          .hub-status { margin-bottom: 8px; }
          .hub-actions, .hub-more { margin-bottom: 8px; }
        }
      `}</style>

      <div className="hub-hero-container">
        <m.div
          className="hub-avatar-wrapper"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={withBasePath('/images/youssef-avatar.webp')}
            alt="Youssef Rajeh"
            className="hub-avatar-img"
          />
        </m.div>

        <m.p
          className="hub-eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Personal Website
        </m.p>

        <IntroName />

        <m.p
          className="hub-status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          <span className="hub-status-dot" aria-hidden="true" />
          Open to software development roles · {CONTACT.location.split(',')[0]}, ON
        </m.p>

        <m.div
          className="hub-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Link href="/portfolio" className="hub-cta">
            <span>View Portfolio</span>
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
          <a href={withBasePath(CV_PATH)} className="hub-cta-secondary" download>
            <i className="fas fa-file-arrow-down" aria-hidden="true"></i>
            <span>Download CV</span>
          </a>
        </m.div>

        <m.div
          className="hub-more"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.5 }}
        >
          <span className="hub-more-label">Also on this site</span>
          <div className="hub-more-links">
            {otherProjects.map((p) =>
              p.kind === "route" ? (
                <Link key={p.label} href={p.href} className="hub-more-link">{p.label}</Link>
              ) : p.kind === "external" ? (
                <a key={p.label} href={p.href} className="hub-more-link" target="_blank" rel="noopener noreferrer">{p.label}</a>
              ) : (
                <a key={p.label} href={withBasePath(p.href)} className="hub-more-link">{p.label}</a>
              )
            )}
          </div>
        </m.div>

        <m.div
          className="hub-socials"
          variants={staggerContainer(0.08, 0.68)}
          initial="hidden"
          animate="visible"
        >
          {socialLinks.map((item) => (
            <m.a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hub-social-btn"
              aria-label={item.label}
              variants={scaleIn}
            >
              <i className={item.icon}></i>
            </m.a>
          ))}
        </m.div>
      </div>

      <footer className="hub-copyright">
        © {new Date().getFullYear()} Youssef Rajeh
      </footer>
    </section>
  );
};

export default LandingPage;
