const STROKE = 2.6

function TickRing({ r = 132, count = 24 }) {
  return Array.from({ length: count }, (_, i) => {
    const deg = (i * 360) / count
    const major = i % 6 === 0
    return (
      <line
        key={i}
        x1="0"
        y1={-r}
        x2="0"
        y2={-(r - (major ? 10 : 5))}
        stroke={major ? '#a3e635' : 'currentColor'}
        strokeWidth={major ? 2 : 1.1}
        opacity={major ? 0.85 : 0.35}
        transform={'rotate(' + deg + ')'}
      />
    )
  })
}

function GlassFrame({ size = 152, accent = 'url(#pa-cyan-lime)' }) {
  const half = size / 2
  const inner = half - 14
  const c = 18
  return (
    <g>
      <rect
        x={-half}
        y={-half}
        width={size}
        height={size}
        rx="28"
        fill="url(#pa-glass)"
        stroke={accent}
        strokeWidth="1.75"
      />
      <rect
        x={-inner}
        y={-inner}
        width={inner * 2}
        height={inner * 2}
        rx="18"
        fill="rgba(7, 23, 45, 0.42)"
        stroke="rgba(184, 232, 255, 0.14)"
        strokeWidth="1"
      />
      {/* Corner tech brackets echoing HIMSISFO logo motif */}
      <g stroke="url(#pa-cyan-lime)" strokeWidth="2.2" opacity="0.9">
        <path d={`M${-half - 10} ${-half + c}V${-half - 10}H${-half + c}`} />
        <path d={`M${half - c} ${-half - 10}H${half + 10}V${-half + c}`} />
        <path d={`M${half + 10} ${half - c}V${half + 10}H${half - c}`} />
        <path d={`M${-half + c} ${half + 10}H${-half - 10}V${half - c}`} />
      </g>
    </g>
  )
}

function EmblemBeranda() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-lime)" />
      {/* Faceted integrity shield core + ascending academic prism */}
      <path
        d="M0 -46 L42 -26 V10 C42 36 22 52 0 60 C-22 52 -42 36 -42 10 V-26 Z"
        fill="url(#pa-panel-cyan)"
        stroke="#5eead4"
        strokeWidth="2.2"
      />
      {/* Academic mortarboard crown */}
      <path
        d="M-36 -14 L0 -32 L36 -14 L0 4 Z"
        fill="url(#pa-cyan-solid)"
        stroke="#e0f9ff"
        strokeWidth="2"
      />
      <path d="M-22 -4 V14 C-12 22 12 22 22 14 V-4" stroke="#a3e635" strokeWidth="2.8" />
      <path d="M36 -14 V10" stroke="#a3e635" strokeWidth="2.4" />
      <circle cx="36" cy="14" r="4" fill="#a3e635" />
      {/* Integrity spark check inside core */}
      <path d="M-11 29 L-3 37 L13 21" stroke="#a3e635" strokeWidth="3.4" />
      {/* Tri-color Connect · Create · Empower satellite nodes */}
      <circle cx="-46" cy="-46" r="5.5" fill="#22d3ee" />
      <circle cx="46" cy="-46" r="5.5" fill="#c084fc" />
      <circle cx="0" cy="-58" r="5.5" fill="#a3e635" className="portal-beacon-node" />
    </g>
  )
}

function EmblemAkademik() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-mint)" />
      {/* Open geometric codex */}
      <path
        d="M-48 -26 C-30 -34 -12 -32 0 -22 C12 -32 30 -34 48 -26 V32 C30 24 12 26 0 36 C-12 26 -30 24 -48 32 Z"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.2"
      />
      <path d="M0 -22 V36" stroke="#5eead4" strokeWidth="2.2" />
      {/* Structured lines */}
      <path d="M-36 -10 H-12 M-36 2 H-14 M-36 14 H-18" stroke="#9beeff" strokeWidth="2.6" />
      <path d="M12 -10 H36 M14 2 H36 M18 14 H34" stroke="#9beeff" strokeWidth="2.6" />
      {/* Bookmark ribbon */}
      <path d="M24 -30 V-6 L30 -11 L36 -6 V-29" fill="#a3e635" />
      {/* Verified integrity badge */}
      <g transform="translate(46 -44)">
        <circle r="18" fill="#081a33" stroke="#a3e635" strokeWidth="2.2" />
        <path d="M-7 0 L-2 5 L8 -6" stroke="#a3e635" strokeWidth="3" />
      </g>
    </g>
  )
}

function EmblemKontak() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-mint)" />
      {/* Sleek credential card */}
      <rect
        x="-50"
        y="-32"
        width="100"
        height="64"
        rx="12"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.2"
      />
      {/* Geometric avatar */}
      <circle cx="-22" cy="-6" r="10" stroke="#5eead4" strokeWidth={STROKE} fill="rgba(94,234,212,0.14)" />
      <path d="M-38 20 C-36 9 -8 9 -6 20" stroke="#5eead4" strokeWidth={STROKE} />
      {/* Verified data bars */}
      <path d="M4 -12 H36 M4 2 H30 M4 16 H22" stroke="#cbd5e1" strokeWidth="3" />
      {/* Encrypted lock seal */}
      <g transform="translate(46 -42)">
        <circle r="18" fill="#081a33" stroke="#a3e635" strokeWidth="2.2" />
        <rect x="-7" y="-2" width="14" height="10" rx="2.5" stroke="#a3e635" strokeWidth="2.2" />
        <path d="M-4 -2 V-6 A4 4 0 0 1 4 -6 V-2" stroke="#a3e635" strokeWidth="2.2" />
      </g>
    </g>
  )
}

function EmblemAspirasi() {
  return (
    <g>
      <GlassFrame accent="url(#pa-mint-lime)" />
      {/* Geometric voice megaphone / broadcast prism */}
      <path
        d="M-44 -8 L-24 -8 L12 -30 V30 L-24 8 H-44 A6 6 0 0 1 -50 2 V-2 A6 6 0 0 1 -44 -8 Z"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.3"
      />
      <path d="M-24 -8 V8" stroke="#5eead4" strokeWidth="2" />
      <path d="M-32 8 L-26 30 H-14 L-19 10" stroke="#5eead4" strokeWidth="2.4" fill="rgba(45,212,191,0.16)" />
      {/* Expanding sonic truth waves */}
      <path d="M24 -14 A18 18 0 0 1 24 14" stroke="#a3e635" strokeWidth="3" />
      <path d="M36 -26 A32 32 0 0 1 36 26" stroke="#5eead4" strokeWidth="2.5" opacity="0.85" />
      <path d="M47 -36 A44 44 0 0 1 47 36" stroke="#22d3ee" strokeWidth="2" opacity="0.5" />
      {/* Protected shield micro-badge */}
      <g transform="translate(-44 -44)">
        <circle r="16" fill="#081a33" stroke="#a3e635" strokeWidth="2" />
        <path d="M0 -8 L7 -4 V2 C7 6 3.5 9 0 10 C-3.5 9 -7 6 -7 2 V-4 Z" fill="rgba(163,230,53,0.22)" stroke="#a3e635" strokeWidth="1.8" />
      </g>
    </g>
  )
}

function EmblemPedoman() {
  return (
    <g>
      <GlassFrame accent="url(#pa-mint-lime)" />
      {/* Layered geometric Aegis Integrity Shield */}
      <path
        d="M0 -54 L46 -34 V6 C46 36 24 54 0 64 C-24 54 -46 36 -46 6 V-34 Z"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.4"
      />
      <path
        d="M0 -38 L32 -24 V4 C32 25 16 38 0 46 C-16 38 -32 25 -32 4 V-24 Z"
        fill="rgba(7, 23, 45, 0.72)"
        stroke="#5eead4"
        strokeWidth="1.8"
      />
      {/* Crisp Anti-Fraud Checkmark Prism */}
      <path d="M-16 3 L-4 15 L20 -11" stroke="#a3e635" strokeWidth="5.2" />
      {/* Top equilibrium spark */}
      <circle cx="0" cy="-54" r="5" fill="#a3e635" className="portal-beacon-node" />
    </g>
  )
}

function EmblemKegiatan() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-lime)" />
      {/* Precision modular schedule matrix */}
      <rect
        x="-46"
        y="-36"
        width="92"
        height="80"
        rx="14"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.2"
      />
      <path d="M-46 -12 H46" stroke="#38e8ff" strokeWidth="2" />
      <path d="M-22 -46 V-26 M22 -46 V-26" stroke="#a3e635" strokeWidth="3.6" />
      {/* 3x2 precision event nodes */}
      {[
        [-24, 4, false],
        [0, 4, true],
        [24, 4, false],
        [-24, 24, false],
        [0, 24, false],
        [24, 24, false],
      ].map(([x, y, active], i) => (
        <rect
          key={i}
          x={x - 7}
          y={y - 6}
          width="14"
          height="12"
          rx="3.5"
          fill={active ? '#a3e635' : 'rgba(148, 226, 255, 0.34)'}
          stroke={active ? '#bef264' : 'rgba(148, 226, 255, 0.65)'}
          strokeWidth="1.4"
        />
      ))}
      <g transform="translate(46 42)">
        <circle r="17" fill="#081a33" stroke="#5eead4" strokeWidth="2.2" />
        <path d="M0 -7 V1 L6 5" stroke="#a3e635" strokeWidth="2.6" />
      </g>
    </g>
  )
}

function EmblemTentang() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-lime)" />
      {/* Interconnected 3-node collective governance triangle */}
      <path
        d="M0 -42 L40 28 L-40 28 Z"
        fill="rgba(34, 211, 238, 0.08)"
        stroke="url(#pa-tri)"
        strokeWidth="2.4"
      />
      <path d="M0 -42 V4 M40 28 L0 4 M-40 28 L0 4" stroke="rgba(184, 232, 255, 0.4)" strokeWidth="1.6" strokeDasharray="4 4" />
      {/* 3 Pillar Nodes */}
      <g transform="translate(0 -42)">
        <circle r="16" fill="#081a33" stroke="#22d3ee" strokeWidth="2.5" />
        <circle r="6" fill="#22d3ee" />
      </g>
      <g transform="translate(40 28)">
        <circle r="16" fill="#081a33" stroke="#c084fc" strokeWidth="2.5" />
        <circle r="6" fill="#c084fc" />
      </g>
      <g transform="translate(-40 28)">
        <circle r="16" fill="#081a33" stroke="#5eead4" strokeWidth="2.5" />
        <circle r="6" fill="#5eead4" />
      </g>
      {/* Central Lime Core */}
      <circle cx="0" cy="4" r="11" fill="rgba(163,230,53,0.2)" stroke="#a3e635" strokeWidth="2.2" />
      <circle cx="0" cy="4" r="4.5" fill="#a3e635" className="portal-beacon-node" />
    </g>
  )
}

function EmblemRekrutmen() {
  return (
    <g>
      <GlassFrame accent="url(#pa-mint-lime)" />
      {/* Dynamic ascending reform gateway / chevrons */}
      <path d="M-36 32 L0 -4 L36 32" stroke="#22d3ee" strokeWidth="3.2" opacity="0.55" />
      <path d="M-36 12 L0 -24 L36 12" stroke="#5eead4" strokeWidth="3.8" />
      <path d="M-30 -10 L0 -40 L30 -10" stroke="#a3e635" strokeWidth="4.4" />
      <path d="M0 -40 V42" stroke="url(#pa-cyan-lime)" strokeWidth="2.6" strokeDasharray="5 5" />
      {/* Floating Join + Beacon */}
      <g transform="translate(44 -42)">
        <circle r="18" fill="#081a33" stroke="#a3e635" strokeWidth="2.2" />
        <path d="M-7 0 H7 M0 -7 V7" stroke="#a3e635" strokeWidth="3" />
      </g>
    </g>
  )
}

function EmblemRedaksi() {
  return (
    <g>
      <GlassFrame accent="url(#pa-violet-cyan)" />
      {/* Translucent editorial grid behind nib */}
      <rect
        x="-46"
        y="-38"
        width="68"
        height="78"
        rx="10"
        fill="url(#pa-panel-violet)"
        stroke="#c084fc"
        strokeWidth="2"
      />
      <path d="M-34 -20 H10 M-34 -6 H6 M-34 8 H10 M-34 22 H-4" stroke="#cbd5e1" strokeWidth="2.6" opacity="0.85" />
      {/* Precision Geometric Fountain Pen Nib */}
      <g transform="translate(22 4) rotate(32)">
        <path
          d="M0 -44 L18 -8 L10 30 H-10 L-18 -8 Z"
          fill="#0b2345"
          stroke="#a3e635"
          strokeWidth="2.5"
        />
        <path d="M0 -44 V-4" stroke="#a3e635" strokeWidth="2.2" />
        <circle cx="0" cy="-2" r="4.5" fill="#22d3ee" />
        <path d="M-11 30 H11 V40 H-11 Z" fill="#c084fc" />
      </g>
    </g>
  )
}

function EmblemKarya() {
  return (
    <g>
      <GlassFrame accent="url(#pa-mint-violet)" />
      {/* Sleek holographic IDE / build frame */}
      <rect
        x="-50"
        y="-36"
        width="100"
        height="74"
        rx="12"
        fill="url(#pa-panel-cyan)"
        stroke="#5eead4"
        strokeWidth="2.2"
      />
      <path d="M-50 -16 H50" stroke="rgba(184,232,255,0.28)" strokeWidth="1.6" />
      <circle cx="-36" cy="-26" r="3" fill="#a3e635" />
      <circle cx="-25" cy="-26" r="3" fill="#22d3ee" />
      <circle cx="-14" cy="-26" r="3" fill="#c084fc" />
      {/* Razor-sharp < / > syntax vector */}
      <path d="M-18 -2 L-32 11 L-18 24" stroke="#38e8ff" strokeWidth="3.6" />
      <path d="M18 -2 L32 11 L18 24" stroke="#c084fc" strokeWidth="3.6" />
      <path d="M6 -6 L-6 28" stroke="#a3e635" strokeWidth="3.6" />
    </g>
  )
}

function EmblemKirim() {
  return (
    <g>
      <GlassFrame accent="url(#pa-violet-cyan)" />
      {/* Trajectory arc */}
      <path
        d="M-46 38 Q-12 28 8 4"
        stroke="#c084fc"
        strokeWidth="2.2"
        strokeDasharray="5 6"
      />
      {/* Faceted kinetic dispatch paper-plane */}
      <path
        d="M-38 -4 L44 -36 L14 38 L-4 10 Z"
        fill="url(#pa-panel-cyan)"
        stroke="#38e8ff"
        strokeWidth="2.4"
      />
      <path d="M44 -36 L-4 10 L-10 30 L4 17" stroke="#a3e635" strokeWidth="2.4" />
      <circle cx="44" cy="-36" r="4.5" fill="#a3e635" className="portal-beacon-node" />
    </g>
  )
}

function EmblemDesain() {
  return (
    <g>
      <GlassFrame accent="url(#pa-cyan-lime)" />
      {/* Layered glass color-token prism cards */}
      <rect
        x="-44"
        y="-36"
        width="34"
        height="72"
        rx="10"
        fill="rgba(34, 211, 238, 0.24)"
        stroke="#22d3ee"
        strokeWidth="2.2"
        transform="rotate(-12 -27 0)"
      />
      <rect
        x="-17"
        y="-40"
        width="34"
        height="76"
        rx="10"
        fill="rgba(192, 132, 252, 0.24)"
        stroke="#c084fc"
        strokeWidth="2.2"
      />
      <rect
        x="10"
        y="-36"
        width="34"
        height="72"
        rx="10"
        fill="rgba(94, 234, 212, 0.24)"
        stroke="#5eead4"
        strokeWidth="2.2"
        transform="rotate(12 27 0)"
      />
      <circle cx="0" cy="20" r="6" fill="#a3e635" className="portal-beacon-node" />
    </g>
  )
}

function Visual({ topic }) {
  switch (topic) {
    case 'beranda':
      return <EmblemBeranda />
    case 'akademik':
      return <EmblemAkademik />
    case 'kontak':
      return <EmblemKontak />
    case 'aspirasi':
      return <EmblemAspirasi />
    case 'pedoman':
      return <EmblemPedoman />
    case 'kegiatan':
      return <EmblemKegiatan />
    case 'tentang':
      return <EmblemTentang />
    case 'rekrutmen':
      return <EmblemRekrutmen />
    case 'redaksi':
      return <EmblemRedaksi />
    case 'karya':
      return <EmblemKarya />
    case 'kirim':
      return <EmblemKirim />
    case 'desain':
      return <EmblemDesain />
    default:
      return <EmblemBeranda />
  }
}

export default function PortalArt({ topic = 'beranda' }) {
  return (
    <svg
      className="portal-art"
      viewBox="-290 -168 580 336"
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <radialGradient id="pa-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#a3e635" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0b1f3a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pa-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#133a69" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#081a34" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="pa-panel-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0f3360" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="pa-panel-violet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#16234e" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="pa-cyan-solid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="100%" stopColor="#1d6fd6" />
        </linearGradient>
        <linearGradient id="pa-cyan-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="55%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
        <linearGradient id="pa-cyan-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
        <linearGradient id="pa-mint-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#a3e635" />
        </linearGradient>
        <linearGradient id="pa-violet-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="pa-mint-violet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
        <linearGradient id="pa-tri" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#5eead4" />
        </linearGradient>
      </defs>

      {/* Subtle ambient halo */}
      <circle r="156" fill="url(#pa-aura)" />

      {/* Precision telemetry circuit rails (left & right mirrored) */}
      <g className="portal-stage" stroke="currentColor">
        {[-1, 1].map((side) => (
          <g key={side} transform={'scale(' + side + ' 1)'}>
            <path
              className="portal-trace-base"
              d="M128 0 H218 L244 -22 H276 M124 -44 H194 L224 -70 H266 M124 44 H194 L224 70 H266"
              opacity="0.3"
              strokeWidth="1.4"
            />
            <path
              className="portal-trace-flow"
              d="M128 0 H218 L244 -22 H276 M124 -44 H194 L224 -70 H266 M124 44 H194 L224 70 H266"
              stroke="url(#pa-cyan-lime)"
              strokeWidth="1.8"
              strokeDasharray="18 82"
              opacity="0.9"
            />
            {[
              [218, 0, '#a3e635'],
              [266, -70, '#22d3ee'],
              [266, 70, '#5eead4'],
            ].map(([x, y, fill], i) => (
              <g
                key={i}
                className={'portal-node portal-node-' + (i + 1)}
                transform={'translate(' + x + ' ' + y + ')'}
              >
                <circle r="7.5" stroke={fill} strokeWidth="1.2" opacity="0.45" />
                <circle r="3.2" fill={fill} stroke="none" />
              </g>
            ))}
          </g>
        ))}

        {/* Rotating outer orbital calibration rings */}
        <g className="portal-ring-outer">
          <circle
            r="146"
            stroke="url(#pa-cyan-lime)"
            strokeWidth="1.2"
            strokeDasharray="36 18 8 18"
            opacity="0.52"
          />
        </g>
        <g className="portal-ring-inner">
          <circle r="126" stroke="currentColor" strokeWidth="1" opacity="0.22" />
          <TickRing r={134} count={24} />
        </g>
      </g>

      {/* Main precision holographic emblem */}
      <g className="portal-emblem-wrap">
        <g className="portal-emblem">
          <Visual topic={topic} />
        </g>
      </g>
    </svg>
  )
}
