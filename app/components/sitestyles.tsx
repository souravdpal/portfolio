import React from "react";

/** Rendered once at the page root. Every other component just uses these classes. */
export function SiteStyles() {
  return (
    <style>{`
      :root {
        --radius-lg: 24px;
        --radius-md: 16px;
        --radius-sm: 10px;
      }

      * { box-sizing: border-box; }

      html { scroll-behavior: smooth; }

      body { margin: 0; }

      ::selection {
        background: var(--accent, #6e8cff);
        color: #fff;
      }

      :where(a, button, input, textarea, select):focus-visible {
        outline: 3px solid var(--accent);
        outline-offset: 3px;
      }

      @keyframes enter-up {
        from { opacity: 0; transform: translateY(24px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes enter-scale {
        from { opacity: 0; transform: scale(0.985); }
        to { opacity: 1; transform: scale(1); }
      }

      @keyframes enter-navbar {
        from { opacity: 0; transform: translate(-50%, -12px); }
        to { opacity: 1; transform: translate(-50%, 0); }
      }

      @keyframes status-pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(53, 214, 138, 0); }
        50% { box-shadow: 0 0 0 5px rgba(53, 214, 138, 0.08); }
      }

      .page {
        min-height: 100vh;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        position: relative;
        overflow-x: hidden;
        transition: background-color 0.4s ease, color 0.4s ease;
      }

      h1, h2, h3, .brand, .eyebrow {
        font-family: "Space Grotesk", "Inter", sans-serif;
      }

      /* ---------- THEME TOKENS ---------- */
      .theme-dark {
        background: #0a0d16;
        color: #eef1f8;
        --glass-bg: rgba(255, 255, 255, 0.06);
        --glass-border: rgba(255, 255, 255, 0.14);
        --glass-shadow: rgba(0, 0, 0, 0.45);
        --muted: rgba(238, 241, 248, 0.65);
        --accent: #8fa4ff;
        --accent-strong: #6e8cff;
        --track-bg: linear-gradient(135deg, #2a2f45, #1c2033);
        --input-bg: rgba(255, 255, 255, 0.05);
      }

      .theme-light {
        background: #f4f6fb;
        color: #202536;
        --glass-bg: rgba(255, 255, 255, 0.82);
        --glass-border: rgba(39, 49, 79, 0.12);
        --glass-shadow: rgba(35, 45, 79, 0.1);
        --muted: #515b70;
        --accent: #4c57b8;
        --accent-strong: #414db2;
        --track-bg: linear-gradient(135deg, #dfe4f7, #eef0fb);
        --input-bg: #ffffff;
      }

      /* ---------- AURORA BACKGROUND ---------- */
      .aurora {
        position: fixed;
        inset: 0;
        z-index: 0;
        overflow: hidden;
        pointer-events: none;
      }

      .blob {
        position: absolute;
        border-radius: 50%;
        filter: blur(90px);
        opacity: 0.55;
        will-change: transform;
      }

      .theme-dark .blob-a { background: #5b6ee8; width: 46vw; height: 46vw; top: -12vw; left: -8vw; animation: drift-a 22s ease-in-out infinite; }
      .theme-dark .blob-b { background: #9b5de5; width: 38vw; height: 38vw; top: 20vh; right: -10vw; animation: drift-b 26s ease-in-out infinite; }
      .theme-dark .blob-c { background: #2fd9c6; width: 34vw; height: 34vw; bottom: -14vw; left: 20vw; animation: drift-c 30s ease-in-out infinite; opacity: 0.35; }

      .theme-light .blob-a { background: #b9c6ff; width: 46vw; height: 46vw; top: -12vw; left: -8vw; animation: drift-a 22s ease-in-out infinite; opacity: 0.6; }
      .theme-light .blob-b { background: #f3c4e8; width: 38vw; height: 38vw; top: 20vh; right: -10vw; animation: drift-b 26s ease-in-out infinite; opacity: 0.55; }
      .theme-light .blob-c { background: #c3f2e6; width: 34vw; height: 34vw; bottom: -14vw; left: 20vw; animation: drift-c 30s ease-in-out infinite; opacity: 0.5; }
      .theme-light .blob { opacity: 0.22; filter: blur(112px); animation: none; }

      @keyframes drift-a {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(6vw, 8vh) scale(1.08); }
      }
      @keyframes drift-b {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(-5vw, 6vh) scale(1.05); }
      }
      @keyframes drift-c {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(4vw, -6vh) scale(1.1); }
      }

      .grain {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
        background-size: 3px 3px;
        mix-blend-mode: overlay;
      }

      @media (prefers-reduced-motion: reduce) {
        .blob { animation: none !important; }
      }

      /* ---------- GLASS ---------- */
      .glass {
        position: relative;
        isolation: isolate;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(24px) saturate(160%);
        -webkit-backdrop-filter: blur(24px) saturate(160%);
        box-shadow: 0 8px 32px var(--glass-shadow);
        border-radius: var(--radius-lg);
        overflow: hidden;
      }

      .glass::before {
        content: "";
        position: absolute;
        z-index: -1;
        width: 280px;
        height: 280px;
        left: var(--pointer-x, -400px);
        top: var(--pointer-y, -400px);
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background: radial-gradient(circle, rgba(143, 164, 255, 0.11), transparent 68%);
        opacity: 0;
        transition: opacity 0.35s ease;
        pointer-events: none;
      }
      .glass:hover::before { opacity: 1; }

      /* ---------- NAVBAR ---------- */
      .navbar {
        position: fixed;
        top: 16px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 50;
        width: min(920px, calc(100% - 32px));
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding: 12px 20px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        box-shadow: 0 6px 24px var(--glass-shadow);
        transition: box-shadow 0.3s ease, padding 0.3s ease;
        animation: enter-navbar 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .navbar--scrolled { box-shadow: 0 10px 36px var(--glass-shadow); }

      .brand {
        font-weight: 600;
        font-size: 1.05rem;
        text-decoration: none;
        color: inherit;
        letter-spacing: -0.01em;
      }

      .nav-links { display: flex; gap: 22px; list-style: none; margin: 0; padding: 0; }
      .nav-links a {
        position: relative;
        text-decoration: none;
        color: var(--muted);
        font-size: 0.92rem;
        transition: color 0.2s ease;
      }
      .nav-links a::after {
        content: "";
        position: absolute;
        left: 0;
        right: 100%;
        bottom: -6px;
        height: 2px;
        border-radius: 999px;
        background: var(--accent);
        transition: right 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .nav-links a:hover { color: inherit; }
      .nav-links a:hover::after { right: 0; }

      .nav-actions { display: flex; align-items: center; gap: 14px; }
      .nav-dropdown, .nav-mobile-menu { position: relative; list-style: none; }
      .nav-dropdown > details > summary,
      .nav-mobile-menu > summary {
        list-style: none;
        color: var(--muted);
        font-size: 0.9rem;
        cursor: pointer;
        white-space: nowrap;
        transition: color 0.2s ease;
      }
      .nav-dropdown > details > summary::-webkit-details-marker,
      .nav-mobile-menu > summary::-webkit-details-marker { display: none; }
      .nav-dropdown > details > summary::after { content: "⌄"; margin-left: 5px; color: var(--accent); }
      .nav-dropdown > details[open] > summary,
      .nav-dropdown > details > summary:hover,
      .nav-mobile-menu > summary:hover { color: inherit; }
      .nav-dropdown-menu {
        position: absolute;
        top: calc(100% + 15px);
        left: 50%;
        z-index: 20;
        width: 210px;
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 8px;
        border: 1px solid var(--glass-border);
        border-radius: 16px;
        background: var(--glass-bg);
        box-shadow: 0 16px 42px var(--glass-shadow);
        backdrop-filter: blur(24px) saturate(160%);
        -webkit-backdrop-filter: blur(24px) saturate(160%);
        transform: translate(-50%, 6px);
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
      }
      .nav-dropdown details[open] .nav-dropdown-menu,
      .nav-dropdown details:focus-within .nav-dropdown-menu {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, 0);
      }
      .nav-dropdown-menu a {
        display: block;
        padding: 9px 10px;
        border-radius: 9px;
        color: var(--muted);
        text-decoration: none;
        font-size: 0.82rem;
        transition: color 0.18s ease, background 0.18s ease;
      }
      .nav-dropdown-menu a::after { display: none; }
      .nav-dropdown-menu a:hover { color: inherit; background: rgba(128,128,128,0.12); }
      .nav-mobile-menu { display: none; }

      /* ---------- THEME TOGGLE ---------- */
      .theme-toggle { background: none; border: none; cursor: pointer; padding: 0; line-height: 0; }

      .toggle-track {
        position: relative;
        display: flex;
        align-items: center;
        width: 52px;
        height: 28px;
        border-radius: 999px;
        padding: 0 7px;
        background: var(--track-bg);
        border: 1px solid var(--glass-border);
        box-shadow: inset 0 1px 3px rgba(0,0,0,0.25);
        transition: background 0.35s ease;
      }

      .toggle-icon { position: relative; z-index: 1; color: var(--muted); transition: color 0.35s ease, opacity 0.35s ease; }
      .toggle-icon--sun { margin-right: auto; }
      .toggle-icon--moon { margin-left: auto; }

      .toggle-track.dark .toggle-icon--moon { color: #ffd76a; }
      .toggle-track.dark .toggle-icon--sun { opacity: 0.35; }
      .toggle-track.light .toggle-icon--sun { color: #e08a2c; }
      .toggle-track.light .toggle-icon--moon { opacity: 0.35; }

      .toggle-thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: linear-gradient(160deg, #ffffff, #d8dcf0);
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        transition: transform 0.35s cubic-bezier(0.65, 0, 0.35, 1);
      }

      .toggle-track.dark .toggle-thumb {
        transform: translateX(24px);
        background: linear-gradient(160deg, #3a3f57, #21243a);
      }

      .cta {
        text-decoration: none;
        font-size: 0.88rem;
        font-weight: 600;
        padding: 8px 16px;
        border-radius: 999px;
        background: var(--accent-strong);
        color: #fff;
        white-space: nowrap;
        transition: filter 0.2s ease, transform 0.2s ease;
      }
      .cta:hover { filter: brightness(1.12); transform: translateY(-1px); }

      /* ---------- LAYOUT ---------- */
      main { position: relative; z-index: auto; max-width: 1040px; margin: 0 auto; padding: 140px 24px 40px; }
      section { margin-bottom: 96px; }

      .hero-card { padding: clamp(32px, 6vw, 64px); animation: enter-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; }

      .hero-card .eyebrow { animation: enter-up 0.7s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .hero-card h1 { animation: enter-up 0.75s 0.16s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .hero-card .hero-copy { animation: enter-up 0.75s 0.24s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .hero-card .hero-stack { animation: enter-up 0.75s 0.30s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .hero-card .hero-buttons { animation: enter-up 0.75s 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; }

      .eyebrow { margin: 0 0 14px; font-size: 0.85rem; color: var(--muted); }

      .hero h1 {
        font-size: clamp(2rem, 5vw, 3.4rem);
        line-height: 1.12;
        margin: 0 0 20px;
        font-weight: 600;
        letter-spacing: -0.02em;
        max-width: 20ch;
      }
      .hero h1 em { font-style: normal; color: var(--accent); }

      .hero-copy { max-width: 52ch; color: var(--muted); font-size: 1.05rem; line-height: 1.6; margin: 0 0 32px; }
      .hero-stack { max-width: 52ch; margin: -16px 0 32px; color: var(--accent); font-size: 0.82rem; line-height: 1.6; letter-spacing: 0.02em; }

      .hero-buttons { display: flex; gap: 14px; flex-wrap: wrap; }

      /* ---------- BUTTONS ---------- */
      .btn-primary, .btn-ghost {
        position: relative;
        overflow: hidden;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
        padding: 12px 22px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        border: none;
        font-family: inherit;
      }

      .btn-icon { transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1); }

      .btn-primary {
        background: var(--accent-strong);
        color: #fff;
        box-shadow: 0 4px 18px rgba(110, 140, 255, 0.35);
        transition: filter 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
      }
      .btn-primary::after {
        content: "";
        position: absolute;
        inset: 0;
        transform: translateX(-140%) skewX(-18deg);
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.18), transparent);
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .btn-primary:hover::after { transform: translateX(140%) skewX(-18deg); }
      .btn-primary:hover { filter: brightness(1.1); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(110, 140, 255, 0.45); }
      .btn-primary:hover .btn-icon { transform: translate(3px, -3px); }
      .btn-primary:active { transform: translateY(0); }
      .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

      .btn-ghost {
        color: inherit;
        border: 1px solid var(--glass-border);
        background: rgba(128,128,128,0.08);
        transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
      }
      .btn-ghost:hover { background: rgba(128,128,128,0.18); border-color: var(--accent); transform: translateY(-2px); }
      .btn-ghost:hover .btn-icon { transform: translate(3px, -3px); }

      .view-all { margin-top: 24px; font-size: 0.9rem; padding: 10px 18px; }

      .motion-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition:
          opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .motion-reveal--visible {
        opacity: 1;
        transform: translateY(0);
      }

      .project-grid .motion-reveal:nth-child(1),
      .services-grid .motion-reveal:nth-child(1) { transition-delay: 0.05s; }
      .project-grid .motion-reveal:nth-child(2),
      .services-grid .motion-reveal:nth-child(2) { transition-delay: 0.11s; }
      .project-grid .motion-reveal:nth-child(3),
      .services-grid .motion-reveal:nth-child(3) { transition-delay: 0.17s; }
      .project-grid .motion-reveal:nth-child(4) { transition-delay: 0.23s; }

      .section-head { margin-bottom: 28px; }
      .section-head h2 { font-size: 1.7rem; margin: 0 0 8px; font-weight: 600; }
      .section-head p { color: var(--muted); margin: 0; }

      /* ---------- PROJECT CARDS ---------- */
      .project-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }

      .project-card {
        padding: 26px;
        color: inherit;
        transition:
          opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.35s ease,
          border-color 0.35s ease;
      }
      .project-card:hover {
        transform: translateY(-7px);
        box-shadow: 0 20px 48px var(--glass-shadow);
        border-color: var(--accent);
      }

      .project-card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
      .project-card h3 { margin: 0; font-size: 1.15rem; }

      .project-icon-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        color: #181717;
        background: #eef0f3;
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        transition: color 0.2s ease, background 0.2s ease, transform 0.2s ease;
      }
      .project-icon-link:hover { color: #fff; background: var(--accent-strong); transform: rotate(8deg); }

      .project-card p { margin: 0 0 18px; color: var(--muted); font-size: 0.92rem; line-height: 1.55; }

      .project-status {
        display: inline-flex;
        align-items: center;
        width: fit-content;
        margin: 0 0 8px;
        padding: 4px 9px;
        border-radius: 999px;
        border: 1px solid rgba(53, 214, 138, 0.28);
        background: rgba(53, 214, 138, 0.1);
        color: #35d68a;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .project-status--live { animation: status-pulse 3.2s ease-in-out infinite; }
      .project-status--prototype { border-color: rgba(143, 164, 255, 0.32); background: rgba(143, 164, 255, 0.12); color: var(--accent); }
      .project-status--in-development { border-color: rgba(246, 190, 92, 0.32); background: rgba(246, 190, 92, 0.12); color: #f6be5c; }
      .project-status--experimental { border-color: rgba(210, 145, 255, 0.32); background: rgba(210, 145, 255, 0.12); color: #d291ff; }

      .services-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
      .service-card { padding: 24px; }
      .service-card { transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease; }
      .service-card:hover { transform: translateY(-6px); border-color: var(--accent); box-shadow: 0 18px 44px var(--glass-shadow); }
      .service-card h3 { margin: 14px 0 8px; font-size: 1.05rem; }
      .service-card p { margin: 0; color: var(--muted); line-height: 1.55; font-size: 0.92rem; }
      .service-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        color: var(--accent);
        background: rgba(143, 164, 255, 0.12);
        border: 1px solid var(--glass-border);
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.35s ease;
      }
      .service-card:hover .service-icon { transform: rotate(-4deg) scale(1.08); background: rgba(143, 164, 255, 0.18); }

      .tag-row { display: flex; gap: 8px; flex-wrap: wrap; }
      .tag { font-size: 0.75rem; padding: 4px 10px; border-radius: 999px; background: rgba(128,128,128,0.15); color: var(--muted); }

      .project-site-link { margin-top: 16px; font-size: 0.85rem; padding: 8px 16px; width: 100%; justify-content: center; }

      .about-card, .contact-card { padding: clamp(28px, 5vw, 48px); }
      .about-card p, .contact-card p { color: var(--muted); line-height: 1.65; max-width: 64ch; }

      .contact-card { width: min(1040px, 100%); display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); padding: 0; }
      .contact-intro { display: flex; flex-direction: column; align-items: flex-start; padding: clamp(30px, 5vw, 58px); text-align: left; }
      .contact-availability { display: inline-flex; align-items: center; gap: 9px; padding: 8px 12px; border: 1px solid rgba(32, 157, 107, .2); border-radius: 999px; color: #176b4d; background: rgba(32, 157, 107, .09); font-size: .74rem; font-weight: 650; }
      .contact-availability-dot { width: 8px; height: 8px; flex: none; border-radius: 50%; background: #21a875; box-shadow: 0 0 0 4px rgba(33, 168, 117, .12); }
      .theme-dark .contact-availability { color: #a2edca; }
      .contact-eyebrow { display: flex; align-items: center; gap: 7px; margin: 32px 0 10px; color: var(--accent); font-size: .72rem; font-weight: 700; letter-spacing: .11em; text-transform: uppercase; }
      .contact-intro h1 { max-width: 10ch; margin: 0; font-size: clamp(2.35rem, 4.5vw, 3.8rem); line-height: 1.04; letter-spacing: -.055em; }
      .contact-intro h1 span { color: var(--accent); }
      .contact-card .contact-lead { max-width: 42ch; margin: 18px 0 0; color: var(--muted); font-size: .98rem; line-height: 1.75; }
      .contact-social-block { width: 100%; margin-top: auto; padding-top: 40px; }
      .contact-social-label { color: var(--muted); font-size: .72rem; font-weight: 650; letter-spacing: .04em; }
      .contact-social-block .social-row { justify-content: flex-start; flex-wrap: wrap; gap: 9px; margin: 12px 0 0; }
      .contact-scroll-link { display: inline-flex; align-items: center; gap: 7px; margin-top: 20px; color: var(--accent); font-size: .78rem; font-weight: 650; text-decoration: none; }
      .contact-scroll-link:hover { text-decoration: underline; text-underline-offset: 4px; }
      .contact-form-panel { padding: clamp(28px, 4.5vw, 52px); border-left: 1px solid var(--glass-border); background: color-mix(in srgb, var(--glass-bg) 62%, transparent); }
      #contact-form { scroll-margin-top: 116px; }
      .contact-form-heading { margin-bottom: 26px; }
      .contact-form-kicker { color: var(--accent); font-size: .68rem; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
      .contact-form-heading h2 { margin: 8px 0 5px; font-size: clamp(1.45rem, 2.2vw, 1.9rem); letter-spacing: -.035em; }
      .contact-form-heading p { margin: 0; color: var(--muted); font-size: .83rem; }

      /* ---------- SOCIAL ROW ---------- */
      .social-row { display: flex; gap: 10px; margin: 20px 0 28px; }
      .social-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        color: var(--muted);
        background: rgba(128,128,128,0.1);
        border: 1px solid var(--glass-border);
        transition: color 0.2s ease, background 0.2s ease, transform 0.2s ease;
      }
      .social-link:hover { color: #fff; background: var(--accent-strong); transform: translateY(-2px); }

      /* ---------- CONTACT FORM ---------- */
      .contact-form { width: 100%; display: flex; flex-direction: column; gap: 18px; }
      .contact-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 14px; }
      .form-row { display: flex; min-width: 0; flex-direction: column; gap: 7px; }
      .form-row label { color: var(--muted); font-size: .76rem; font-weight: 650; }
      .contact-optional { margin-left: 4px; color: var(--muted); font-size: .68rem; font-weight: 450; }
      .contact-control { width: 100%; min-height: 46px; border: 1px solid var(--glass-border); border-radius: 12px; padding: 11px 13px; color: #202536; background: var(--input-bg); font: inherit; font-size: .86rem; transition: border-color .18s ease, box-shadow .18s ease, background .18s ease; }
      .theme-dark .contact-control { color: #eef1f8; }
      .contact-control::placeholder { color: #70798b; opacity: 1; }
      .theme-dark .contact-control::placeholder { color: #aeb5c5; }
      .contact-control:focus { border-color: var(--accent); outline: none; box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 19%, transparent); }
      .contact-control:focus-visible { outline: none; }
      select.contact-control { color-scheme: light; }
      .theme-dark select.contact-control { color-scheme: dark; }
      .contact-field--message { grid-column: 1 / -1; }
      .contact-field--message textarea { min-height: 130px; resize: vertical; }
      .contact-submit { min-height: 48px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; padding: 12px 18px; border-radius: 13px; font-size: .87rem; font-weight: 700; cursor: pointer; }
      .contact-submit:disabled { opacity: .65; cursor: wait; }
      .form-status { display: flex; align-items: center; gap: 9px; margin: 0; border-radius: 12px; padding: 11px 13px; font-size: .8rem; line-height: 1.45; }
      .form-status--ok { color: #176b4d; background: rgba(32, 157, 107, .1); border: 1px solid rgba(32, 157, 107, .22); }
      .form-status--err { color: #a03443; background: rgba(212, 65, 82, .09); border: 1px solid rgba(212, 65, 82, .2); }
      .theme-dark .form-status--ok { color: #a2edca; }
      .theme-dark .form-status--err { color: #ffc0c8; }

      .footer { position: relative; z-index: 1; text-align: center; padding: 28px 24px 40px; color: var(--muted); font-size: 0.85rem; }

      .social-link, .tag, .project-status { transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease, color 0.25s ease; }
      .social-link:hover { transform: translateY(-3px) scale(1.04); }
      .tag:hover { border-color: var(--accent); transform: translateY(-1px); }

      .form-status { animation: enter-up 0.35s cubic-bezier(0.22, 1, 0.36, 1) both; }

      /* ---------- HINA AMBIENT AGENT ---------- */
      .hina-intro-section {
        display: grid;
        grid-template-columns: 90px minmax(0, 1fr);
        align-items: center;
        gap: 24px;
        max-width: 760px;
        margin: 12px auto 100px;
        padding: 20px 0;
        scroll-margin-top: 110px;
      }
      .hina-intro-section .hina-orb { width: 76px; height: 76px; }
      .hina-intro-section .eyebrow { margin-bottom: 8px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.12em; font-weight: 700; }
      .hina-intro-section h2 { margin: 0; font-size: clamp(2rem, 4vw, 2.8rem); line-height: 1.05; letter-spacing: -0.04em; }
      .hina-intro-section h2 span { color: var(--accent); }
      .hina-intro-section p:not(.eyebrow) { margin: 10px 0 0; max-width: 55ch; color: var(--muted); line-height: 1.65; }
      .hina-shortcut-hint { display: inline-block; margin-top: 12px; color: var(--muted); font-size: 0.76rem; }
      kbd { border: 1px solid var(--glass-border); border-radius: 5px; padding: 2px 6px; background: rgba(128,128,128,0.1); font: inherit; }

      .hina-orb {
        position: relative;
        flex: none;
        overflow: hidden;
        border-radius: 50%;
        background:
          radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0 3%, transparent 4%),
          linear-gradient(135deg, #9d7dff 3%, #638bff 52%, #48d9cb);
        box-shadow: inset 10px -12px 22px rgba(26,34,130,0.28), 0 12px 36px rgba(92,111,226,0.32);
        animation: hina-float 5s ease-in-out infinite;
      }
      .hina-orb::before, .hina-orb::after, .hina-orb span {
        content: "";
        position: absolute;
        border-radius: 50%;
        filter: blur(2px);
      }
      .hina-orb::before { width: 58%; height: 58%; left: -8%; top: 10%; background: rgba(255,255,255,0.28); animation: hina-liquid-a 5s ease-in-out infinite; }
      .hina-orb::after { width: 50%; height: 50%; right: -10%; bottom: -5%; background: rgba(73,238,210,0.45); animation: hina-liquid-b 5.8s ease-in-out infinite; }
      .hina-orb span { width: 28%; height: 28%; right: 15%; top: 12%; background: rgba(228,214,255,0.56); animation: hina-liquid-c 4.3s ease-in-out infinite; }
      @keyframes hina-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
      @keyframes hina-liquid-a { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(11%,12%) scale(1.12); } }
      @keyframes hina-liquid-b { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-11%,-10%) scale(1.2); } }
      @keyframes hina-liquid-c { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-5%,7%) scale(0.8); } }

      .hina-ambient { position: fixed; top: 104px; right: 28px; z-index: 35; display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .hina-docked-orb {
        position: relative;
        width: 62px; height: 62px;
        overflow: visible;
        border: 1px solid rgba(255,255,255,0.42);
        border-radius: 50%;
        background:
          radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0 3%, transparent 4%),
          linear-gradient(135deg, #9d7dff 3%, #638bff 52%, #48d9cb);
        box-shadow: inset 8px -10px 20px rgba(26,34,130,0.28), 0 8px 26px rgba(92,111,226,0.4);
        cursor: pointer;
        animation: hina-breathe 5s ease-in-out infinite;
      }
      .hina-docked-orb::before, .hina-docked-orb::after, .hina-orb-liquid {
        content: "";
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
      }
      .hina-orb-liquid { filter: blur(1px); }
      .hina-orb-liquid--one { width: 62%; height: 62%; left: -8%; top: 10%; background: rgba(255,255,255,0.26); animation: hina-liquid-a 5s ease-in-out infinite; }
      .hina-orb-liquid--two { width: 50%; height: 50%; right: -8%; bottom: -4%; background: rgba(73,238,210,0.42); animation: hina-liquid-b 5.8s ease-in-out infinite; }
      .hina-orb-liquid--three { width: 26%; height: 26%; right: 14%; top: 12%; background: rgba(228,214,255,0.5); animation: hina-liquid-c 4.3s ease-in-out infinite; }
      @keyframes hina-breathe { 0%,100% { transform: scale(1); box-shadow: inset 8px -10px 20px rgba(26,34,130,0.28), 0 8px 26px rgba(92,111,226,0.36); } 50% { transform: scale(1.045); box-shadow: inset 8px -10px 20px rgba(26,34,130,0.24), 0 10px 34px rgba(92,111,226,0.54); } }
      .hina-docked-orb--listening { animation: hina-listening 1.1s ease-in-out infinite; }
      @keyframes hina-listening { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(143,164,255,0.12), 0 0 32px rgba(143,164,255,0.52); } }
      .hina-docked-orb--thinking::before { inset: -5px; border: 2px solid transparent; border-top-color: rgba(255,255,255,0.85); border-right-color: rgba(73,238,210,0.75); animation: hina-swirl 1.6s linear infinite; }
      @keyframes hina-swirl { to { transform: rotate(360deg); } }
      .hina-docked-orb--speaking::after { inset: -4px; border: 1px solid rgba(143,164,255,0.7); animation: hina-ripple 1.3s ease-out infinite; }
      @keyframes hina-ripple { 0% { opacity: 0.8; transform: scale(0.92); } 100% { opacity: 0; transform: scale(1.55); } }
      .hina-orb-caption { color: var(--muted); font-size: 0.62rem; letter-spacing: 0.08em; text-transform: uppercase; }
      .hina-orb-caption i { display: inline-block; width: 5px; height: 5px; margin: 0 3px 1px; border-radius: 50%; background: #35d68a; }

      .hina-context-hint {
        position: fixed;
        top: 184px;
        right: 22px;
        width: min(230px, calc(100vw - 32px));
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 7px 10px;
        padding: 11px 12px;
        border-left: 2px solid var(--accent);
        color: inherit;
        background: var(--glass-bg);
        box-shadow: 0 8px 26px var(--glass-shadow);
        backdrop-filter: blur(18px);
        animation: enter-up 0.35s ease both;
      }
      .hina-context-hint > span { font-size: 0.75rem; line-height: 1.35; }
      .hina-context-hint > button { border: 0; padding: 2px; color: var(--muted); background: transparent; cursor: pointer; }
      .hina-context-hint .hina-context-question { grid-column: 1 / -1; justify-self: start; color: var(--accent); font-size: 0.72rem; }

      .hina-command-dock {
        position: fixed;
        left: 50%;
        bottom: max(20px, env(safe-area-inset-bottom));
        z-index: 45;
        width: min(660px, calc(100vw - 32px));
        transform: translateX(-50%);
        transition: width 0.3s ease;
      }
      .hina-command-dock--expanded { width: min(760px, calc(100vw - 32px)); }
      .hina-prompt-rotation { display: flex; flex-direction: column; align-items: center; gap: 3px; margin-bottom: 10px; text-align: center; }
      .hina-prompt-rotation > span { color: var(--muted); font-size: 0.65rem; }
      .hina-prompt-window { position: relative; min-height: 22px; width: 100%; }
      .hina-prompt-window button {
        position: absolute; inset: 0;
        border: 0; padding: 0;
        color: var(--accent);
        background: transparent;
        font: inherit; font-size: 0.8rem;
        cursor: pointer;
        opacity: 0; visibility: hidden;
        transform: translateY(5px);
        transition: opacity 0.4s ease, transform 0.4s ease, visibility 0.4s;
      }
      .hina-prompt-window button.hina-prompt--active { position: relative; opacity: 1; visibility: visible; transform: translateY(0); }
      .hina-prompt-window button:hover { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
      .hina-command-bar {
        min-height: 58px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 7px 9px 7px 17px;
        border: 1px solid var(--glass-border);
        border-radius: 999px;
        background: color-mix(in srgb, var(--glass-bg) 92%, transparent);
        box-shadow: 0 12px 38px var(--glass-shadow);
        backdrop-filter: blur(24px) saturate(170%);
        -webkit-backdrop-filter: blur(24px) saturate(170%);
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }
      .hina-command-bar:focus-within { border-color: var(--accent); box-shadow: 0 12px 42px var(--glass-shadow), 0 0 0 3px rgba(110,140,255,0.1); }
      .hina-command-indicator { width: 9px; height: 9px; flex: none; border-radius: 50%; background: linear-gradient(135deg, #9d7dff, #48d9cb); box-shadow: 0 0 12px rgba(143,164,255,0.55); }
      .hina-command-bar input { min-width: 0; flex: 1; border: 0; outline: 0; padding: 10px 0; color: inherit; background: transparent; font: inherit; font-size: 0.9rem; }
      .hina-command-bar input::placeholder { color: var(--muted); }
      .hina-command-shortcut { color: var(--muted); font-size: 0.72rem; opacity: 0.65; }
      .hina-command-bar button {
        width: 40px; height: 40px; flex: none;
        display: inline-flex; align-items: center; justify-content: center;
        border: 0; border-radius: 50%; color: #fff; background: var(--accent-strong);
        cursor: pointer; transition: transform 0.2s ease, opacity 0.2s ease;
      }
      .hina-command-bar button:hover:not(:disabled) { transform: translateY(-2px); }
      .hina-command-bar button:disabled { opacity: 0.45; cursor: default; }
      .hina-thinking { display: inline-flex; align-items: center; gap: 4px; min-height: 18px; }
      .hina-thinking i { width: 5px; height: 5px; border-radius: 50%; background: var(--muted); animation: hina-dots 1s ease-in-out infinite; }
      .hina-thinking i:nth-child(2) { animation-delay: 0.14s; }
      .hina-thinking i:nth-child(3) { animation-delay: 0.28s; }
      .hina-thinking--compact { transform: scale(0.8); }
      @keyframes hina-dots { 0%,100% { transform: translateY(0); opacity: 0.45; } 50% { transform: translateY(-4px); opacity: 1; } }

      .hina-narrator {
        position: fixed;
        left: 50%;
        bottom: 118px;
        z-index: 32;
        width: min(850px, calc(100vw - 40px));
        max-height: min(42vh, 360px);
        overflow-y: auto;
        transform: translateX(-50%);
        text-align: center;
        pointer-events: none;
        scrollbar-width: thin;
      }
      .hina-narrator-current { opacity: 0; transform: translateY(10px); transition: opacity 0.35s ease, transform 0.35s ease; }
      .hina-narrator-current--visible { opacity: 1; transform: translateY(0); }
      .hina-narrator-question { margin: 0 0 10px; color: var(--muted); font-size: 0.78rem; }
      .hina-narrator-answer { margin: 0; font-size: clamp(1.25rem, 2.3vw, 1.85rem); line-height: 1.4; font-weight: 500; text-wrap: balance; text-shadow: 0 2px 20px var(--glass-shadow); }
      .hina-narrator-previous { position: absolute; inset: 0; display: grid; place-items: center; color: var(--muted); font-size: clamp(1.2rem, 2vw, 1.7rem); animation: hina-answer-out 0.4s ease both; }
      @keyframes hina-answer-out { to { opacity: 0; transform: translateY(-8px); } }
      .hina-generated-links, .hina-project-previews { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 8px; margin: 14px auto 0; pointer-events: auto; }
      .hina-link-chip, .hina-cta-action {
        min-height: 36px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        padding: 7px 12px; border: 1px solid var(--glass-border); border-radius: 999px;
        color: inherit; background: var(--glass-bg); box-shadow: 0 5px 16px var(--glass-shadow);
        text-decoration: none; font-size: 0.76rem; backdrop-filter: blur(12px);
        transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .hina-link-chip:hover, .hina-cta-action:hover { transform: translateY(-2px); border-color: var(--accent); color: var(--accent); }
      .hina-cta-action { color: #fff; border-color: transparent; background: var(--accent-strong); }
      .hina-project-previews { flex-direction: column; align-items: stretch; width: min(460px, 100%); }
      .hina-project-preview {
        display: flex; align-items: center; justify-content: space-between; gap: 20px;
        padding: 8px 0; border-bottom: 1px solid var(--glass-border);
        color: inherit; text-align: left; text-decoration: none; pointer-events: auto;
        transition: color 0.2s ease, padding 0.2s ease;
      }
      .hina-project-preview:hover { padding-left: 5px; color: var(--accent); }
      .hina-project-preview span { display: flex; align-items: baseline; gap: 9px; }
      .hina-project-preview strong { font-size: 0.85rem; }
      .hina-project-preview small { color: var(--muted); font-size: 0.68rem; }
      .hina-action-trail { position: fixed; left: 50%; bottom: 104px; z-index: 40; transform: translateX(-50%); color: var(--accent); font-size: 0.74rem; letter-spacing: 0.03em; text-align: center; }
      body.hina-action-dimmed::after { content: ""; position: fixed; inset: 0; z-index: 14; background: rgba(5,7,16,0.55); pointer-events: none; animation: hina-dim 0.25s ease both; }
      @keyframes hina-dim { from { opacity: 0; } to { opacity: 1; } }
      .hina-spotlight { position: relative; z-index: 16 !important; animation: hina-spotlight 1.7s ease both; }
      @keyframes hina-spotlight { 0%,100% { box-shadow: 0 0 0 0 rgba(143,164,255,0); } 35% { box-shadow: 0 0 0 5px rgba(143,164,255,0.38), 0 0 50px rgba(143,164,255,0.22); } }

      @media (max-width: 720px) {
        .nav-links { display: none; }
        .navbar { border-radius: var(--radius-md); }
        .nav-mobile-menu { display: block; }
        .nav-mobile-menu > summary {
          padding: 8px 10px;
          border-radius: 999px;
          border: 1px solid var(--glass-border);
          color: inherit;
        }
        .nav-mobile-dropdown {
          top: calc(100% + 13px);
          right: 0;
          left: auto;
          width: 220px;
          transform: translateY(6px);
          opacity: 0;
          visibility: hidden;
        }
        .nav-mobile-menu[open] .nav-mobile-dropdown {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }
        .services-grid { grid-template-columns: 1fr; }
        .hero-stack { margin-top: -8px; }
        .hero-card { padding: 30px 24px; }
        .contact-card { grid-template-columns: minmax(0, 1fr); }
        .contact-intro { padding: 34px 28px 28px; }
        .contact-intro h1 { max-width: 12ch; font-size: clamp(2.4rem, 10vw, 3.2rem); }
        .contact-social-block { padding-top: 28px; }
        .contact-form-panel { border-top: 1px solid var(--glass-border); border-left: 0; }
        section { margin-bottom: 72px; }
        .glass::before { display: none; }
        .hina-intro-section { grid-template-columns: 64px minmax(0, 1fr); gap: 16px; margin: 0 auto 72px; }
        .hina-intro-section .hina-orb { width: 58px; height: 58px; }
        .hina-intro-section h2 { font-size: clamp(1.9rem, 9vw, 2.5rem); }
        .hina-ambient { top: 88px; right: 12px; }
        .hina-docked-orb { width: 52px; height: 52px; }
        .hina-orb-caption { font-size: 0.56rem; }
        .hina-context-hint { top: 155px; right: 10px; }
        .hina-narrator { bottom: 112px; width: calc(100vw - 28px); max-height: 34vh; }
        .hina-narrator-answer { font-size: clamp(1.1rem, 5vw, 1.45rem); }
        .hina-command-dock { bottom: max(14px, env(safe-area-inset-bottom)); width: calc(100vw - 24px); }
        .hina-command-bar { min-height: 54px; }
        .hina-command-bar input { font-size: 0.84rem; }
        .hina-action-trail { bottom: 94px; width: calc(100vw - 28px); }
      }

      @media (max-width: 420px) {
        .navbar { gap: 8px; padding: 10px 12px; }
        .contact-intro { padding: 28px 22px 24px; }
        .contact-form-panel { padding: 26px 20px; }
        .contact-form-grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .contact-field--message { grid-column: auto; }
        .nav-actions { gap: 8px; }
        .navbar .cta { padding: 8px 11px; font-size: 0.78rem; }
        .toggle-track { transform: scale(0.9); transform-origin: center; }
        .hina-narrator { bottom: 104px; }
        .hina-prompt-rotation > span { font-size: 0.6rem; }
        .hina-prompt-window button { font-size: 0.74rem; }
        .hina-project-preview span { gap: 6px; }
        .hina-project-preview small { font-size: 0.62rem; }
      }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
        .motion-reveal {
          opacity: 1;
          transform: none;
        }
        .hina-orb,
        .hina-orb::before,
        .hina-orb::after,
        .hina-orb span,
        .hina-docked-orb,
        .hina-docked-orb::before,
        .hina-docked-orb::after,
        .hina-orb-liquid,
        .hina-thinking i {
          animation: none !important;
        }
      }
    `}</style>
  );
}
