"use client";

import { useId, type CSSProperties } from "react";

const avatarCss = `
.dione-avatar .float { animation: dione-float var(--float, 4s) ease-in-out infinite; }
.dione-avatar .flow { stroke-dasharray: 14 86; animation: dione-dash var(--orbit, 3s) linear infinite; }
.dione-avatar .star { transform-origin: 32px 29px; animation: dione-star var(--float, 4s) ease-in-out infinite; }
.dione-avatar .dot { animation: dione-blink 2.4s ease-in-out infinite; }
@keyframes dione-float { 50% { transform: translateY(-2.5px); } }
@keyframes dione-dash { to { stroke-dashoffset: -100; } }
@keyframes dione-star { 50% { transform: scale(.65) rotate(90deg); } }
@keyframes dione-blink { 50% { opacity: .15; } }
@media (prefers-reduced-motion: reduce) { .dione-avatar * { animation: none !important; } .dione-avatar .moon { display: none; } }
`;

const motion = {
  idle: { orbit: "3s", float: "4s", moon: "5s" },
  thinking: { orbit: "0.8s", float: "1.2s", moon: "1.2s" },
  speaking: { orbit: "1.5s", float: "0.9s", moon: "2.5s" },
} as const;

export type DioneAvatarState = keyof typeof motion;

export function DioneAvatar({ state = "idle", size = 44 }: { state?: DioneAvatarState; size?: number }) {
  const id = `dione-${useId().replace(/:/g, "")}`;
  const { orbit, float, moon } = motion[state];
  const style = { "--float": float, "--orbit": orbit } as CSSProperties;

  return (
    <svg
      className="dione-avatar"
      viewBox="-2 0 68 64"
      width={size}
      height={size}
      role="img"
      aria-label={`Dione assistant, ${state}`}
      style={style}
    >
      <style>{avatarCss}</style>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#4a3589" />
          <stop offset="1" stopColor="#120c26" />
        </radialGradient>
      </defs>
      <g className="float">
        <g transform="rotate(-20 32 32)">
          <path d="M3 32A29 9 0 0 1 61 32" fill="none" stroke="#8b6fe8" strokeWidth="3" strokeLinecap="round" />
          <path className="flow" pathLength="100" d="M3 32A29 9 0 0 1 61 32" fill="none" stroke="#e9ddff" strokeWidth="3" strokeLinecap="round" />
          <circle className="moon" r="2.6" fill="#fff">
            <animateMotion dur={moon} repeatCount="indefinite" path="M3 32A29 9 0 0 1 61 32A29 9 0 0 1 3 32" />
            <animate attributeName="opacity" dur={moon} repeatCount="indefinite" calcMode="discrete" values="1;0" keyTimes="0;0.5" />
          </circle>
        </g>
        <circle cx="32" cy="32" r="17" fill={`url(#${id})`} stroke="#a88cff" strokeWidth="2.5" />
        <path className="star" d="M32 21Q33.5 27.5 40 29Q33.5 30.5 32 37Q30.5 30.5 24 29Q30.5 27.5 32 21Z" fill="#fff" />
        <circle className="dot" cx="39" cy="38" r="1.5" fill="#c9b6ff" />
        <circle className="dot" style={{ animationDelay: "-1.2s" }} cx="25" cy="39" r="1" fill="#c9b6ff" />
        <g transform="rotate(-20 32 32)">
          <path d="M61 32A29 9 0 0 1 3 32" fill="none" stroke="#8b6fe8" strokeWidth="3" strokeLinecap="round" />
          <path className="flow" pathLength="100" d="M61 32A29 9 0 0 1 3 32" fill="none" stroke="#e9ddff" strokeWidth="3" strokeLinecap="round" />
          <circle className="moon" r="2.6" fill="#fff">
            <animateMotion dur={moon} repeatCount="indefinite" path="M3 32A29 9 0 0 1 61 32A29 9 0 0 1 3 32" />
            <animate attributeName="opacity" dur={moon} repeatCount="indefinite" calcMode="discrete" values="0;1" keyTimes="0;0.5" />
          </circle>
        </g>
      </g>
    </svg>
  );
}
