import React from 'react'

/**
 * Custom Solarpunk Hero Illustration:
 * A sunlit biodome & smart membrane filtration system woven with neural network nodes,
 * molecular hexagons (PFAS / RDKit structures), solar collectors, and botanical leaves.
 */
export function HeroSolarpunkIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 560 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Solarpunk illustration combining a sunlit botanical dome, membrane molecular filtration rings, and artificial intelligence neural pathways"
    >
      <defs>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6C85F" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#F4B942" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F4B942" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="domeGlass" x1="140" y1="90" x2="420" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#E6F3EA" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#D3ECE8" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="canopyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26855E" />
          <stop offset="100%" stopColor="#145239" />
        </linearGradient>
        <linearGradient id="waterStream" x1="90" y1="360" x2="470" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#167C80" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#20A39E" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1B6B4A" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="solarPanel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D4E56" />
          <stop offset="100%" stopColor="#143A40" />
        </linearGradient>
      </defs>

      {/* Atmospheric solar halo */}
      <circle cx="410" cy="110" r="105" fill="url(#sunGlow)" className="animate-sun-pulse" />
      <circle cx="410" cy="110" r="40" fill="#F4B942" fillOpacity="0.85" />
      <circle cx="410" cy="110" r="52" stroke="#D98A1C" strokeWidth="1.5" strokeDasharray="4 6" strokeOpacity="0.6" />

      {/* Sunbeams & brass orbital rings */}
      <g stroke="#D98A1C" strokeOpacity="0.35" strokeWidth="1.2">
        <line x1="410" y1="44" x2="410" y2="26" />
        <line x1="458" y1="62" x2="472" y2="48" />
        <line x1="476" y1="110" x2="494" y2="110" />
        <line x1="362" y1="62" x2="348" y2="48" />
        <line x1="344" y1="110" x2="326" y2="110" />
      </g>

      {/* Orbital precision ring */}
      <ellipse
        cx="280"
        cy="255"
        rx="225"
        ry="150"
        transform="rotate(-12 280 255)"
        stroke="#1B6B4A"
        strokeOpacity="0.16"
        strokeWidth="1.25"
        strokeDasharray="6 6"
      />
      <ellipse
        cx="280"
        cy="255"
        rx="200"
        ry="120"
        transform="rotate(9 280 255)"
        stroke="#D98A1C"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Base terraced ground / wetland platform */}
      <path
        d="M52 384 C120 356, 440 356, 508 384 C470 422, 90 422, 52 384 Z"
        fill="#DCEAD4"
        stroke="#A4C49B"
        strokeWidth="1.5"
      />
      <path
        d="M84 374 C160 350, 400 350, 476 374"
        stroke="url(#waterStream)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M110 388 C190 368, 370 368, 450 388"
        stroke="#20A39E"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeDasharray="8 10"
        className="animate-dash-flow"
      />

      {/* Main Solarpunk Geodesic Biodome */}
      <path
        d="M135 358 C135 190, 210 112, 280 112 C350 112, 425 190, 425 358 Z"
        fill="url(#domeGlass)"
        stroke="#1B6B4A"
        strokeWidth="2.2"
      />
      {/* Geodesic structural ribs */}
      <path d="M280 112 L280 358" stroke="#1B6B4A" strokeOpacity="0.22" strokeWidth="1.4" />
      <path d="M280 112 C225 160, 195 250, 192 358" stroke="#1B6B4A" strokeOpacity="0.22" strokeWidth="1.4" />
      <path d="M280 112 C335 160, 365 250, 368 358" stroke="#1B6B4A" strokeOpacity="0.22" strokeWidth="1.4" />
      <path d="M153 272 Q280 250 407 272" stroke="#1B6B4A" strokeOpacity="0.2" strokeWidth="1.4" />
      <path d="M180 198 Q280 182 380 198" stroke="#1B6B4A" strokeOpacity="0.2" strokeWidth="1.4" />

      {/* Central Living Botanical Tree inside Dome morphing into Neural Canopy */}
      <path
        d="M280 356 C280 310, 278 278, 280 238"
        stroke="#1B6B4A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M280 296 C258 278, 240 268, 222 252" stroke="#1B6B4A" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M280 282 C304 264, 324 252, 340 234" stroke="#1B6B4A" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M280 254 C264 236, 254 220, 248 198" stroke="#23855D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M280 250 C298 232, 310 214, 316 192" stroke="#23855D" strokeWidth="2.2" strokeLinecap="round" />

      {/* Botanical Leaves */}
      <path d="M222 252 C202 250, 196 232, 214 226 C228 222, 234 238, 222 252 Z" fill="url(#canopyGrad)" />
      <path d="M340 234 C358 232, 366 214, 348 208 C334 204, 326 220, 340 234 Z" fill="url(#canopyGrad)" />
      <path d="M248 198 C230 188, 232 168, 250 172 C264 176, 262 192, 248 198 Z" fill="#2CA16F" />
      <path d="M316 192 C334 184, 332 164, 314 168 C300 172, 302 186, 316 192 Z" fill="#2CA16F" />
      <path d="M280 216 C266 196, 272 172, 280 162 C288 172, 294 196, 280 216 Z" fill="#1B6B4A" />

      {/* Neural Network Graph Overlaying the Canopy */}
      <g className="animate-node-glow">
        <line x1="214" y1="226" x2="248" y2="174" stroke="#D98A1C" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="248" y1="174" x2="280" y2="162" stroke="#D98A1C" strokeWidth="1.5" />
        <line x1="280" y1="162" x2="314" y2="168" stroke="#D98A1C" strokeWidth="1.5" />
        <line x1="314" y1="168" x2="348" y2="208" stroke="#D98A1C" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="248" y1="174" x2="314" y2="168" stroke="#167C80" strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="214" y1="226" x2="280" y2="238" stroke="#167C80" strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="348" y1="208" x2="280" y2="238" stroke="#167C80" strokeWidth="1.2" strokeOpacity="0.6" />

        <circle cx="214" cy="226" r="4.5" fill="#F4B942" stroke="#14241B" strokeWidth="1.3" />
        <circle cx="248" cy="174" r="5" fill="#FFFFFF" stroke="#D98A1C" strokeWidth="2" />
        <circle cx="280" cy="162" r="6" fill="#F4B942" stroke="#14241B" strokeWidth="1.5" />
        <circle cx="314" cy="168" r="5" fill="#FFFFFF" stroke="#D98A1C" strokeWidth="2" />
        <circle cx="348" cy="208" r="4.5" fill="#F4B942" stroke="#14241B" strokeWidth="1.3" />
        <circle cx="280" cy="238" r="4.5" fill="#20A39E" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>

      {/* Left Floating Card: RDKit / Membrane Hexagonal Polymer Chain */}
      <g className="animate-float-gentle">
        <rect
          x="36"
          y="148"
          width="116"
          height="96"
          rx="14"
          fill="#FFFFFF"
          fillOpacity="0.94"
          stroke="#C9DEC4"
          strokeWidth="1.5"
        />
        <text x="50" y="168" fill="#1B6B4A" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          MEMBRANE AI
        </text>
        {/* Benzene / Polymer Hexagons */}
        <polygon
          points="72,184 85,191 85,206 72,213 59,206 59,191"
          stroke="#1B6B4A"
          strokeWidth="1.8"
          fill="#E8F4EC"
        />
        <polygon
          points="98,199 111,206 111,221 98,228 85,221 85,206"
          stroke="#167C80"
          strokeWidth="1.8"
          fill="#E5F4F4"
        />
        <line x1="111" y1="206" x2="128" y2="196" stroke="#D98A1C" strokeWidth="2" />
        <circle cx="131" cy="194" r="4" fill="#F4B942" stroke="#14241B" strokeWidth="1.2" />
        <circle cx="72" cy="198.5" r="5.5" stroke="#1B6B4A" strokeWidth="1.2" strokeDasharray="2 2" />
      </g>

      {/* Right Floating Card: Solar & Hydro Telemetry */}
      <g className="animate-float-gentle" style={{ animationDelay: '1.8s' }}>
        <rect
          x="412"
          y="214"
          width="118"
          height="92"
          rx="14"
          fill="#FFFFFF"
          fillOpacity="0.94"
          stroke="#C9DEC4"
          strokeWidth="1.5"
        />
        <text x="426" y="234" fill="#167C80" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          ECO-TELEMETRY
        </text>
        {/* Mini trend chart */}
        <polyline
          points="428,284 446,272 464,276 484,256 502,262 516,246"
          stroke="#1B6B4A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="484" cy="256" r="3.5" fill="#F4B942" stroke="#14241B" strokeWidth="1.2" />
        <circle cx="516" cy="246" r="3.5" fill="#167C80" stroke="#FFFFFF" strokeWidth="1.2" />
        <rect x="428" y="290" width="38" height="5" rx="2.5" fill="#D5E8D9" />
        <rect x="472" y="290" width="24" height="5" rx="2.5" fill="#F4B942" fillOpacity="0.7" />
      </g>

      {/* Left Solar Panel Array */}
      <g transform="translate(80, 314) skewX(-16)">
        <rect x="0" y="0" width="54" height="32" rx="4" fill="url(#solarPanel)" stroke="#8BB8A8" strokeWidth="1.5" />
        <line x1="18" y1="0" x2="18" y2="32" stroke="#53939A" strokeWidth="1" />
        <line x1="36" y1="0" x2="36" y2="32" stroke="#53939A" strokeWidth="1" />
        <line x1="0" y1="16" x2="54" y2="16" stroke="#53939A" strokeWidth="1" />
      </g>
      <line x1="102" y1="346" x2="102" y2="368" stroke="#5C7568" strokeWidth="2.5" />

      {/* Right Wind Turbine Silhouette */}
      <g transform="translate(466, 294)">
        <line x1="0" y1="18" x2="0" y2="82" stroke="#4D6E5D" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="18" r="3.5" fill="#D98A1C" />
        <path d="M0 18 L-4 -10 L3 -6 Z" fill="#1B6B4A" />
        <path d="M0 18 L24 30 L18 35 Z" fill="#1B6B4A" />
        <path d="M0 18 L-22 32 L-19 25 Z" fill="#1B6B4A" />
      </g>

      {/* Bottom Data Flow Nodes */}
      <circle cx="170" cy="370" r="4" fill="#167C80" />
      <circle cx="280" cy="364" r="5" fill="#F4B942" stroke="#14241B" strokeWidth="1.4" />
      <circle cx="390" cy="370" r="4" fill="#1B6B4A" />
    </svg>
  )
}

/**
 * Custom botanical-circuit section divider
 */
export function BotanicalCircuitDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B9D2B8] to-[#8BB494]" />
      <svg width="72" height="24" viewBox="0 0 72 24" fill="none">
        <path d="M4 12 H24" stroke="#8BB494" strokeWidth="1.4" />
        <path d="M48 12 H68" stroke="#8BB494" strokeWidth="1.4" />
        <circle cx="24" cy="12" r="2.5" fill="#D98A1C" />
        <circle cx="48" cy="12" r="2.5" fill="#D98A1C" />
        <path d="M36 4 C31 8, 31 16, 36 20 C41 16, 41 8, 36 4 Z" fill="#1B6B4A" fillOpacity="0.85" />
        <circle cx="36" cy="12" r="2" fill="#F6F9F3" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B9D2B8] to-[#8BB494]" />
    </div>
  )
}

/**
 * Domain emblem illustrations for project categories & skill pillars
 */
export function DomainIllustration({ domain, className = 'w-11 h-11' }) {
  switch (domain) {
    case 'ai-informatics':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="12" fill="#E7F4EC" stroke="#B7DBC3" strokeWidth="1.2" />
          <polygon points="24,11 33,16 33,26 24,31 15,26 15,16" stroke="#1B6B4A" strokeWidth="1.8" fill="#FFFFFF" />
          <circle cx="24" cy="11" r="2.5" fill="#F4B942" />
          <circle cx="33" cy="26" r="2.5" fill="#167C80" />
          <circle cx="15" cy="26" r="2.5" fill="#1B6B4A" />
          <path d="M24 21 L24 37" stroke="#1B6B4A" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="24" cy="21" r="3" fill="#1B6B4A" />
        </svg>
      )
    case 'water-membrane':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="12" fill="#E4F3F4" stroke="#B2DADD" strokeWidth="1.2" />
          <path
            d="M24 11 C24 11, 33 21, 33 27.5 C33 32.5, 29 36.5, 24 36.5 C19 36.5, 15 32.5, 15 27.5 C15 21, 24 11, 24 11 Z"
            fill="#FFFFFF"
            stroke="#167C80"
            strokeWidth="1.8"
          />
          <path d="M16.5 27 H31.5" stroke="#D98A1C" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="21" cy="31" r="1.8" fill="#167C80" />
          <circle cx="27" cy="31" r="1.8" fill="#1B6B4A" />
        </svg>
      )
    case 'esg-sustainability':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="12" fill="#FBF4E2" stroke="#EBD39D" strokeWidth="1.2" />
          <circle cx="24" cy="20" r="7" fill="#F4B942" fillOpacity="0.35" stroke="#D98A1C" strokeWidth="1.8" />
          <path d="M13 33 C17 26, 31 26, 35 33" stroke="#1B6B4A" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 33 C24 27, 29 24, 33 24 C32 29, 28 33, 24 33 Z" fill="#1B6B4A" />
          <path d="M24 33 C24 28, 19 25, 15 25 C16 30, 20 33, 24 33 Z" fill="#2A8D63" />
        </svg>
      )
    case 'dl-systems':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="12" fill="#ECF3E8" stroke="#C3D9BA" strokeWidth="1.2" />
          <circle cx="15" cy="17" r="3" fill="#1B6B4A" />
          <circle cx="15" cy="31" r="3" fill="#167C80" />
          <circle cx="25" cy="24" r="3.5" fill="#F4B942" stroke="#14241B" strokeWidth="1.2" />
          <circle cx="34" cy="17" r="3" fill="#167C80" />
          <circle cx="34" cy="31" r="3" fill="#1B6B4A" />
          <path d="M18 18 L22 22 M18 30 L22 26 M28 22 L31 18 M28 26 L31 30" stroke="#4A5D52" strokeWidth="1.5" />
        </svg>
      )
  }
}

/**
 * Panoramic Solarpunk Footer Horizon SVG
 */
export function SolarpunkHorizonFooter({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="horizonSky" x1="600" y1="0" x2="600" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6F9F3" stopOpacity="0" />
          <stop offset="100%" stopColor="#DCEBD6" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="1200" height="180" fill="url(#horizonSky)" />
      {/* Sun arc */}
      <circle cx="930" cy="112" r="46" fill="#F4B942" fillOpacity="0.28" />
      <circle cx="930" cy="112" r="24" fill="#F4B942" fillOpacity="0.55" />

      {/* Rolling terraced hills */}
      <path d="M0 135 Q220 92 480 126 T980 116 L1200 132 L1200 180 L0 180 Z" fill="#CFE3C8" />
      <path d="M0 150 Q310 118 650 146 T1200 138 L1200 180 L0 180 Z" fill="#B6D4AE" />

      {/* Tiny Solarpunk biodomes & turbines along ridge */}
      <path d="M210 122 C210 96, 254 96, 254 122 Z" fill="#FFFFFF" fillOpacity="0.82" stroke="#1B6B4A" strokeWidth="1.5" />
      <path d="M262 124 C262 106, 290 106, 290 124 Z" fill="#E8F4EC" stroke="#1B6B4A" strokeWidth="1.4" />

      {/* Turbines */}
      <g stroke="#2B6B50" strokeWidth="1.6">
        <line x1="740" y1="74" x2="740" y2="128" />
        <line x1="740" y1="74" x2="727" y2="62" />
        <line x1="740" y1="74" x2="755" y2="66" />
        <line x1="740" y1="74" x2="738" y2="91" />
      </g>
      <g stroke="#2B6B50" strokeWidth="1.4">
        <line x1="815" y1="86" x2="815" y2="128" />
        <line x1="815" y1="86" x2="804" y2="76" />
        <line x1="815" y1="86" x2="827" y2="79" />
        <line x1="815" y1="86" x2="814" y2="100" />
      </g>

      {/* Neural constellation dotted arc */}
      <path d="M120 70 Q420 20 760 58" stroke="#167C80" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 6" />
      <circle cx="120" cy="70" r="3" fill="#167C80" fillOpacity="0.4" />
      <circle cx="445" cy="40" r="3.5" fill="#D98A1C" fillOpacity="0.55" />
      <circle cx="760" cy="58" r="3" fill="#1B6B4A" fillOpacity="0.45" />
    </svg>
  )
}
