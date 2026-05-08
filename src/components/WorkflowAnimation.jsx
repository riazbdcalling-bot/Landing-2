// Animated SVG workflow node visualization — used as fallback when a project
// doesn't yet have a real video/image. Three variants based on category to give
// each tile a distinct feel.

export default function WorkflowAnimation({ accent, variant = 'flow' }) {
  if (variant === 'AI') return <AIVariant accent={accent} />
  if (variant === 'Chatbots') return <ChatVariant accent={accent} />
  return <FlowVariant accent={accent} />
}

function FlowVariant({ accent }) {
  const nodes = [
    { x: 70, y: 90, label: 'IN' },
    { x: 200, y: 60, label: 'CHECK' },
    { x: 200, y: 150, label: 'PARSE' },
    { x: 330, y: 105, label: 'API' },
    { x: 460, y: 105, label: 'OUT' },
  ]
  const paths = [
    'M92,90 Q145,75 178,62',
    'M92,90 Q145,120 178,150',
    'M222,60 Q275,75 308,103',
    'M222,150 Q275,135 308,107',
    'M352,105 L438,105',
  ]
  return (
    <svg viewBox="0 0 540 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="bg-flow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" className={`text-orange-500/40`} />
        </linearGradient>
        <linearGradient id="line-flow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.7)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <path d={d} fill="none" stroke="url(#line-flow)" strokeWidth="2" strokeDasharray="4 80">
            <animate attributeName="stroke-dashoffset" values="0;-84" dur={`${2 + i * 0.25}s`} repeatCount="indefinite" />
          </path>
        </g>
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x - 22} y={n.y - 14} width="44" height="28" rx="6" fill="rgba(10,10,10,0.7)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.7)" fontFamily="monospace" letterSpacing="1">{n.label}</text>
          <circle cx={n.x + 16} cy={n.y - 10} r="2.5" fill="#fb923c">
            <animate attributeName="opacity" values="1;0.3;1" dur={`${1.5 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  )
}

function AIVariant({ accent }) {
  return (
    <svg viewBox="0 0 540 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="brain" cx="50%" cy="50%">
          <stop offset="0%" stopColor="rgba(251,146,60,0.4)" />
          <stop offset="100%" stopColor="rgba(251,146,60,0)" />
        </radialGradient>
      </defs>
      <circle cx="270" cy="110" r="80" fill="url(#brain)" />
      {/* Concentric rings */}
      {[40, 60, 80].map((r, i) => (
        <circle key={i} cx="270" cy="110" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="2 4">
          <animateTransform attributeName="transform" type="rotate" from={`0 270 110`} to={`${i % 2 === 0 ? 360 : -360} 270 110`} dur={`${15 + i * 5}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* Particles around */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const x = 270 + 90 * Math.cos((deg * Math.PI) / 180)
        const y = 110 + 90 * Math.sin((deg * Math.PI) / 180)
        return (
          <circle key={i} cx={x} cy={y} r="3" fill="rgba(255,255,255,0.7)">
            <animate attributeName="r" values="3;5;3" dur={`${2 + i * 0.2}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.4;1" dur={`${2 + i * 0.2}s`} repeatCount="indefinite" />
          </circle>
        )
      })}
      <text x="270" y="115" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.85)" fontFamily="monospace" letterSpacing="3">AI CORE</text>
    </svg>
  )
}

function ChatVariant({ accent }) {
  const messages = [
    { x: 60, y: 50, w: 180, side: 'L', delay: 0 },
    { x: 300, y: 90, w: 180, side: 'R', delay: 0.4 },
    { x: 60, y: 130, w: 200, side: 'L', delay: 0.8 },
    { x: 320, y: 170, w: 160, side: 'R', delay: 1.2 },
  ]
  return (
    <svg viewBox="0 0 540 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      {messages.map((m, i) => (
        <g key={i} opacity="0">
          <rect x={m.x} y={m.y} width={m.w} height="22" rx="11" fill={m.side === 'L' ? 'rgba(255,255,255,0.08)' : 'rgba(251,146,60,0.4)'} stroke="rgba(255,255,255,0.15)" />
          <line x1={m.x + 16} y1={m.y + 11} x2={m.x + m.w - 16} y2={m.y + 11} stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 3" />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.85;1" dur="6s" begin={`${m.delay}s`} repeatCount="indefinite" />
        </g>
      ))}
    </svg>
  )
}
