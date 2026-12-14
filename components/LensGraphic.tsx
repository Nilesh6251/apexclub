import React from "react";

interface LensGraphicProps {
  onClick?: () => void;
}

export default function LensGraphic({ onClick }: LensGraphicProps) {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center sm:max-w-[420px]">
      {/* Soft ambient red glow behind lens */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-brand-red/15 blur-3xl"
      />

      <button
        type="button"
        onClick={onClick}
        aria-label="Open lens photo preview slideshow"
        className="group relative flex h-full w-full items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/40"
      >
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full drop-shadow-2xl"
          role="img"
          aria-label="apexphotoclub 50mm f/1.2 camera lens graphic"
        >
          <defs>
            <radialGradient id="lensOuterMetal" cx="50%" cy="50%" r="50%">
              <stop offset="62%" stopColor="#2a1e1e" />
              <stop offset="86%" stopColor="#1b1212" />
              <stop offset="96%" stopColor="#3c2d2d" />
              <stop offset="100%" stopColor="#140d0d" />
            </radialGradient>

            <radialGradient id="lensGlassCore" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ff656a" stopOpacity="0.85" />
              <stop offset="28%" stopColor="#e0242b" stopOpacity="0.92" />
              <stop offset="68%" stopColor="#4f0d12" />
              <stop offset="100%" stopColor="#120809" />
            </radialGradient>

            <linearGradient id="lensHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#e0242b" stopOpacity="0.22" />
            </linearGradient>

            <path
              id="apexLensTextPath"
              d="M 200, 200 m -154, 0 a 154,154 0 1,1 308,0 a 154,154 0 1,1 -308,0"
            />
          </defs>

          {/* Outer barrel */}
          <circle
            cx="200"
            cy="200"
            r="192"
            fill="url(#lensOuterMetal)"
            stroke="#4c3838"
            strokeWidth="2"
          />

          {/* Knurled focus ring ticks */}
          <g className="animate-spin-slow origin-center">
            <circle
              cx="200"
              cy="200"
              r="176"
              fill="none"
              stroke="#5c4646"
              strokeWidth="6"
              strokeDasharray="2 7"
            />
            <text
              fill="#f3e5e0"
              fontSize="11.5"
              fontWeight="600"
              letterSpacing="2.9"
              className="font-sans uppercase"
            >
              <textPath href="#apexLensTextPath" startOffset="2%">
                APEXPHOTOCLUB · 50mm 1:1.2 · ⌀72 · MADE FOR MEMORIES ·
              </textPath>
            </text>
          </g>

          {/* Signature red ring */}
          <circle
            cx="200"
            cy="200"
            r="134"
            fill="none"
            stroke="#e0242b"
            strokeWidth="3.5"
          />

          {/* Concentric inner rings */}
          <circle
            cx="200"
            cy="200"
            r="122"
            fill="#140c0d"
            stroke="#3a2929"
            strokeWidth="1.5"
          />
          <circle
            cx="200"
            cy="200"
            r="104"
            fill="none"
            stroke="#4d3535"
            strokeWidth="1.2"
            strokeDasharray="10 5"
            className="animate-spin-reverse-slow origin-center"
          />

          {/* Glass reflection core */}
          <circle cx="200" cy="200" r="88" fill="url(#lensGlassCore)" />
          <circle cx="200" cy="200" r="88" fill="url(#lensHighlight)" />

          {/* Aperture blades ring */}
          <g
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
            fill="none"
            className="transition-transform duration-500 group-hover:scale-95 origin-center"
          >
            <polygon points="200,136 255,168 255,232 200,264 145,232 145,168" />
            <circle cx="200" cy="200" r="36" stroke="rgba(255,255,255,0.35)" />
          </g>

          {/* Specular glass glints */}
          <ellipse
            cx="168"
            cy="164"
            rx="20"
            ry="10"
            transform="rotate(-32 168 164)"
            fill="rgba(255,255,255,0.34)"
          />
          <circle cx="236" cy="238" r="7" fill="rgba(255,190,190,0.35)" />
          <circle cx="246" cy="224" r="3.5" fill="rgba(255,255,255,0.45)" />
        </svg>

        <span className="sr-only">Click to view studio photo slideshow</span>
      </button>
    </div>
  );
}
