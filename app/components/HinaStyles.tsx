import React from "react";

/** Render once in layout.tsx, right AFTER <SiteStyles /> and <MediaStyles />. */
export function HinaStyles() {
  return (
    <style>{`
      /* ---------- /hina intro ---------- */
      .hx-intro { display: grid; grid-template-columns: 90px minmax(0,1fr); align-items: center; gap: 24px; max-width: 760px; margin: 12px auto 100px; padding: 20px 0; scroll-margin-top: 110px; }
      .hx-intro-orb { width: 76px; height: 76px; display: grid; place-items: center; }
      .hx-intro .eyebrow { margin-bottom: 8px; color: var(--accent); text-transform: uppercase; letter-spacing: .12em; font-weight: 700; }
      .hx-intro h2 { margin: 0; font-size: clamp(2rem,4vw,2.8rem); line-height: 1.05; letter-spacing: -.04em; }
      .hx-intro h2 span { color: var(--accent); }
      .hx-intro p:not(.eyebrow) { margin: 10px 0 0; max-width: 55ch; color: var(--muted); line-height: 1.65; }
      kbd { border: 1px solid var(--glass-border); border-radius: 5px; padding: 2px 6px; background: rgba(128,128,128,.1); font: inherit; font-size: .85em; }
      @keyframes hx-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }

      /* ---------- orb (draggable, snaps to corner) ---------- */
      .hx-orb-wrap { position: fixed; z-index: 55; display: flex; flex-direction: column; align-items: center; gap: 6px; touch-action: none; transition: none; }
      .hx-orb-wrap:not(.hx-dragging) { animation: hx-snap .35s cubic-bezier(.34,1.56,.64,1); }
      @keyframes hx-snap { from { transform: scale(.88); } to { transform: scale(1); } }
      .hx-tr { top: 104px; right: 24px; } .hx-tl { top: 104px; left: 24px; }
      .hx-br { bottom: 92px; right: 24px; } .hx-bl { bottom: 92px; left: 24px; }
      .hx-dragging { z-index: 70; cursor: grabbing; }

      .hx-orb { position: relative; width: 62px; height: 62px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 50%; cursor: grab; touch-action: none; background: transparent; }
      .hx-orb::before, .hx-orb::after, .hx-liquid { content: ""; position: absolute; border-radius: 50%; pointer-events: none; }
      .hx-liquid { filter: blur(1px); }
      .hx-liquid--1 { width: 62%; height: 62%; left: -8%; top: 10%; background: rgba(255,255,255,.26); animation: hx-la 5s ease-in-out infinite; }
      .hx-liquid--2 { width: 50%; height: 50%; right: -8%; bottom: -4%; background: rgba(73,238,210,.42); animation: hx-lb 5.8s ease-in-out infinite; }
      .hx-liquid--3 { width: 26%; height: 26%; right: 14%; top: 12%; background: rgba(228,214,255,.5); animation: hx-lc 4.3s ease-in-out infinite; }
      @keyframes hx-la { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(11%,12%) scale(1.12); } }
      @keyframes hx-lb { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-11%,-10%) scale(1.2); } }
      @keyframes hx-lc { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-5%,7%) scale(.8); } }
      @keyframes hx-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.045); box-shadow: inset 8px -10px 20px rgba(26,34,130,.24), 0 10px 34px rgba(92,111,226,.54); } }
      .hx-orb--listening { animation: hx-listen 1.1s ease-in-out infinite; }
      @keyframes hx-listen { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(143,164,255,.12), 0 0 32px rgba(143,164,255,.52); } }
      .hx-orb--thinking::before { inset: -5px; border: 2px solid transparent; border-top-color: rgba(255,255,255,.85); border-right-color: rgba(73,238,210,.75); animation: hx-spin 1.6s linear infinite; }
      @keyframes hx-spin { to { transform: rotate(360deg); } }
      .hx-orb--speaking::after { inset: -4px; border: 1px solid rgba(143,164,255,.7); animation: hx-ripple 1.3s ease-out infinite; }
      @keyframes hx-ripple { 0% { opacity: .8; transform: scale(.92); } 100% { opacity: 0; transform: scale(1.55); } }
      .hx-caption { color: var(--muted); font-size: .62rem; letter-spacing: .08em; text-transform: uppercase; user-select: none; }
      .hx-caption i { display: inline-block; width: 5px; height: 5px; margin: 0 3px 1px; border-radius: 50%; background: #35d68a; }

      /* ---------- proactive hint (next to orb) ---------- */
      .hx-hint { position: absolute; top: 6px; width: 210px; display: grid; grid-template-columns: 1fr auto; gap: 6px 8px; align-items: center; padding: 10px 12px; border-radius: 14px; border: 1px solid var(--glass-border); background: var(--glass-bg); box-shadow: 0 8px 26px var(--glass-shadow); backdrop-filter: blur(18px); animation: enter-up .35s ease both; }
      .hx-tr .hx-hint, .hx-br .hx-hint { right: calc(100% + 10px); }
      .hx-tl .hx-hint, .hx-bl .hx-hint { left: calc(100% + 10px); }
      .hx-hint > span { font-size: .75rem; line-height: 1.35; }
      .hx-hint-ask { grid-column: 1 / -1; justify-self: start; border: 0; padding: 0; background: none; color: var(--accent); font: inherit; font-size: .72rem; cursor: pointer; }

      .hx-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border: 0; border-radius: 50%; padding: 0; color: var(--muted); background: transparent; cursor: pointer; transition: background .2s, color .2s; }
      .hx-icon-btn:hover { color: inherit; background: rgba(128,128,128,.16); }

      /* ---------- answer card ---------- */
      .hx-card { position: fixed; z-index: 56; width: min(400px, calc(100vw - 32px)); max-height: min(56vh, 480px); overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; padding: 14px 16px 16px; border: 1px solid var(--glass-border); border-radius: 20px; background: color-mix(in srgb, var(--glass-bg) 88%, rgba(10,13,22,.5)); box-shadow: 0 18px 50px var(--glass-shadow); backdrop-filter: blur(26px) saturate(170%); -webkit-backdrop-filter: blur(26px) saturate(170%); animation: hx-card-in .35s cubic-bezier(.22,1,.36,1) both; scrollbar-width: thin; pointer-events: auto; }
      @keyframes hx-card-in { from { opacity: 0; transform: translateY(10px) scale(.97); } to { opacity: 1; transform: none; } }
      .hx-card--tr { top: 176px; right: 24px; } .hx-card--tl { top: 176px; left: 24px; }
      .hx-card--br { bottom: 190px; right: 24px; } .hx-card--bl { bottom: 190px; left: 24px; }
      .hx-card-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
      .hx-card-question { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--muted); font-size: .74rem; }
      .hx-card-tools { display: inline-flex; gap: 2px; flex: none; }
      .hx-card-tools, .hx-actions, .hx-projects, .hx-followups, .hx-tour, .hx-code-copy, .hx-code-block pre { pointer-events: auto; }
      .hx-card-answer { margin: 0; font-size: 1rem; line-height: 1.55; font-weight: 500; overflow-wrap: anywhere; }
      .hx-card-answer strong { color: var(--accent); font-weight: 750; }
      .hx-card-answer em { font-style: italic; }
      .hx-answer-bullet { display: block; position: relative; padding-left: 1.1em; }
      .hx-answer-bullet::before { content: ""; position: absolute; left: .2em; top: .68em; width: .32em; height: .32em; border-radius: 50%; background: var(--accent); }
      .hx-inline-code { padding: .08em .35em; border: 1px solid var(--glass-border); border-radius: 5px; background: rgba(255,255,255,.08); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .9em; }
      .hx-code-block { overflow: hidden; margin: 12px 0 2px; border: 1px solid var(--glass-border); border-radius: 12px; background: rgba(8, 12, 22, .82); color: #e8ecf8; font-size: .78rem; pointer-events: auto; }
      .hx-code-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 7px 10px; border-bottom: 1px solid rgba(255,255,255,.12); color: #aeb8d2; font-size: .66rem; letter-spacing: .04em; text-transform: uppercase; }
      .hx-code-copy { display: inline-flex; align-items: center; gap: 5px; border: 0; border-radius: 6px; padding: 4px 6px; color: #e8ecf8; background: rgba(255,255,255,.08); font: inherit; font-size: .68rem; text-transform: none; cursor: pointer; }
      .hx-code-copy:hover { background: rgba(255,255,255,.16); }
      .hx-code-block pre { max-height: 250px; overflow: auto; margin: 0; padding: 11px 12px; white-space: pre; }
      .hx-code-block code { color: inherit; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: inherit; }
      .hx-trail { margin: 10px 0 0; color: var(--accent); font-size: .72rem; letter-spacing: .03em; }
      .hx-tour { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; color: var(--muted); font-size: .72rem; }
      .hx-text-btn { display: inline-flex; align-items: center; gap: 5px; border: 0; padding: 4px 8px; border-radius: 999px; color: var(--accent); background: rgba(143,164,255,.12); font: inherit; font-size: .72rem; cursor: pointer; }

      .hx-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
      .hx-chip, .hx-cta { min-height: 34px; display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border: 1px solid var(--glass-border); border-radius: 999px; color: inherit; background: rgba(128,128,128,.08); text-decoration: none; font: inherit; font-size: .76rem; cursor: pointer; transition: transform .2s, border-color .2s, color .2s; }
      .hx-chip:hover, .hx-cta:hover { transform: translateY(-2px); border-color: var(--accent); color: var(--accent); }
      .hx-cta { color: #fff; border-color: transparent; background: var(--accent-strong); }
      .hx-cta:hover { color: #fff; filter: brightness(1.1); }
      .hx-projects { display: flex; flex-direction: column; margin-top: 12px; }
      .hx-project { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--glass-border); color: inherit; text-decoration: none; transition: color .2s, padding .2s; }
      .hx-project:last-child { border-bottom: 0; }
      .hx-project:hover { padding-left: 5px; color: var(--accent); }
      .hx-project span { display: flex; align-items: baseline; gap: 9px; }
      .hx-project strong { font-size: .86rem; } .hx-project small { color: var(--muted); font-size: .68rem; }
      .hx-project svg { transform: rotate(45deg); }

      .hx-followups { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--glass-border); }
      .hx-followups button { border: 0; padding: 3px 0; background: none; color: var(--muted); font: inherit; font-size: .78rem; text-align: left; cursor: pointer; animation: enter-up .4s ease both; transition: color .2s; }
      .hx-followups button:nth-child(2) { animation-delay: .08s; } .hx-followups button:nth-child(3) { animation-delay: .16s; }
      .hx-followups button:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }

      .hx-dots { display: inline-flex; gap: 4px; align-items: center; min-height: 20px; }
      .hx-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--muted); animation: hx-dot 1s ease-in-out infinite; }
      .hx-dots i:nth-child(2) { animation-delay: .14s; } .hx-dots i:nth-child(3) { animation-delay: .28s; }
      @keyframes hx-dot { 0%,100% { transform: translateY(0); opacity: .45; } 50% { transform: translateY(-4px); opacity: 1; } }

      /* ---------- command bar ---------- */
      .hx-dock { position: fixed; left: 50%; bottom: max(20px, env(safe-area-inset-bottom)); z-index: 57; width: min(660px, calc(100vw - 32px)); transform: translateX(-50%); animation: hx-dock-in .3s cubic-bezier(.22,1,.36,1) both; }
      @keyframes hx-dock-in { from { opacity: 0; transform: translate(-50%, 12px); } to { opacity: 1; transform: translate(-50%, 0); } }
      .hx-prompts { display: flex; flex-direction: column; align-items: center; gap: 3px; margin-bottom: 10px; text-align: center; }
      .hx-prompts > span { color: var(--muted); font-size: .65rem; }
      .hx-prompt-window { position: relative; min-height: 22px; width: 100%; }
      .hx-prompt-window button { position: absolute; inset: 0; border: 0; padding: 0; color: var(--accent); background: transparent; font: inherit; font-size: .82rem; cursor: pointer; opacity: 0; visibility: hidden; transform: translateY(5px); transition: opacity .4s, transform .4s, visibility .4s; }
      .hx-prompt-window button.hx-prompt--active { position: relative; opacity: 1; visibility: visible; transform: none; }
      .hx-prompt-window button:hover { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
      .hx-bar { min-height: 58px; display: flex; align-items: center; gap: 12px; padding: 7px 9px 7px 17px; border: 1px solid var(--glass-border); border-radius: 999px; background: color-mix(in srgb, var(--glass-bg) 92%, rgba(10,13,22,.4)); box-shadow: 0 12px 38px var(--glass-shadow); backdrop-filter: blur(24px) saturate(170%); -webkit-backdrop-filter: blur(24px) saturate(170%); }
      .hx-bar:focus-within { border-color: var(--accent); box-shadow: 0 12px 42px var(--glass-shadow), 0 0 0 3px rgba(110,140,255,.12); }
      .hx-bar-dot { width: 9px; height: 9px; flex: none; border-radius: 50%; background: linear-gradient(135deg,#9d7dff,#48d9cb); box-shadow: 0 0 12px rgba(143,164,255,.55); }
      .hx-bar input { min-width: 0; flex: 1; border: 0; outline: 0; padding: 10px 0; color: inherit; background: transparent; font: inherit; font-size: .92rem; }
      .hx-bar input::placeholder { color: var(--muted); }
      .hx-bar-keys { color: var(--muted); font-size: .66rem; opacity: .65; white-space: nowrap; }
      .hx-bar-btn { width: 40px; height: 40px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; color: #fff; background: var(--accent-strong); cursor: pointer; transition: transform .2s, opacity .2s; }
      .hx-bar-btn:hover:not(:disabled) { transform: translateY(-2px); }
      .hx-bar-btn:disabled { opacity: .45; cursor: default; }
      .hx-bar-btn--ghost { color: inherit; background: rgba(128,128,128,.14); width: 36px; height: 36px; }
      .hx-bar-btn--live { color: #fff; background: #e5484d; animation: hx-listen 1.1s ease-in-out infinite; }

      /* ---------- spotlight (no full-page dim, page stays usable) ---------- */
      .hx-spotlight { position: relative; z-index: 16 !important; animation: hx-spot 1.8s ease both; border-radius: var(--radius-lg); }
      @keyframes hx-spot { 0%,100% { box-shadow: 0 0 0 0 rgba(143,164,255,0); } 35% { box-shadow: 0 0 0 5px rgba(143,164,255,.4), 0 0 50px rgba(143,164,255,.24); } }

      /* ---------- mobile: bottom sheet ---------- */
      @media (max-width: 720px) {
        .hx-tr, .hx-tl { top: 88px; } .hx-br, .hx-bl { bottom: 84px; }
        .hx-tr, .hx-br { right: 12px; } .hx-tl, .hx-bl { left: 12px; }
        .hx-orb { width: 52px; height: 52px; } .hx-caption { font-size: .56rem; }
        .hx-card { left: 12px !important; right: 12px !important; top: auto !important; width: auto; max-height: 46vh; border-radius: 20px 20px 16px 16px; }
        .hx-card--tr, .hx-card--tl { bottom: 84px !important; }
        .hx-card--br, .hx-card--bl { bottom: 148px !important; }
        .hx-hint { display: none; }
        .hx-dock { bottom: max(14px, env(safe-area-inset-bottom)); width: calc(100vw - 24px); }
        .hx-bar { min-height: 54px; } .hx-bar-keys { display: none; }
        .hx-intro { grid-template-columns: 64px minmax(0,1fr); gap: 16px; margin: 0 auto 72px; }
        .hx-intro-orb { width: 58px; height: 58px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .hx-orb, .hx-orb::before, .hx-orb::after, .hx-liquid, .hx-intro-orb, .hx-dots i, .hx-orb-wrap, .hx-card, .hx-dock { animation: none !important; }
      }
    `}</style>
  );
}
