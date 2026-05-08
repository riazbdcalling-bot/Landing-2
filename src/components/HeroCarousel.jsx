import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Play, Pause } from 'lucide-react'
import { useLang } from '../i18n/LangContext.jsx'
import { projects } from '../data/content.js'

const AUTO_ADVANCE_MS = 6500

export default function HeroCarousel() {
  const { lang, t } = useLang()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  const slides = projects.slice(0, 5)

  useEffect(() => {
    if (paused) return
    timerRef.current = setTimeout(() => {
      setActive(i => (i + 1) % slides.length)
    }, AUTO_ADVANCE_MS)
    return () => clearTimeout(timerRef.current)
  }, [active, paused, slides.length])

  return (
    <section
      className="relative w-full h-[88vh] min-h-[640px] max-h-[860px] overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === active ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          aria-hidden={i !== active}
        >
          <SlideMedia slide={slide} active={i === active} />

          {/* Gradient for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative h-full max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col justify-end pb-24 lg:pb-32">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6 text-white/80">
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] uppercase tracking-wider font-medium">
                  {slide.category}
                </span>
                <span className="text-sm">
                  {slide.flag} {slide.client} · {slide.region}
                </span>
              </div>

              <h2 className="headline text-white text-5xl md:text-6xl lg:text-7xl mb-6">
                {slide.title[lang]}
              </h2>

              <p className="text-white/85 text-lg max-w-xl mb-8 leading-relaxed">
                {slide.summary[lang]}
              </p>

              <div className="flex items-center gap-6">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/60 mb-1">Result</div>
                  <div className="text-white text-xl font-medium">{slide.metric[lang]}</div>
                </div>
                <div className="hidden sm:block">
                  <div className="text-[11px] uppercase tracking-wider text-white/60 mb-1">Stack</div>
                  <div className="text-white text-sm font-mono">{slide.stack.slice(0, 3).join(' · ')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Carousel controls — JPL style: counter + dots + play/pause at bottom */}
      <div className="absolute bottom-6 lg:bottom-10 right-6 lg:right-10 z-20 flex items-center gap-5">
        <div className="text-white/80 text-sm font-mono tabular-nums">
          <span className="text-white">{String(active + 1).padStart(2, '0')}</span>
          <span className="mx-2 text-white/40">/</span>
          <span>{String(slides.length).padStart(2, '0')}</span>
        </div>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); setPaused(false) }}
              className={`h-1.5 rounded-full transition-all ${i === active ? 'w-8 bg-white' : 'w-4 bg-white/35 hover:bg-white/55'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setPaused(p => !p)}
          className="w-9 h-9 rounded-full border border-white/30 hover:border-white hover:bg-white/10 flex items-center justify-center transition-all"
          aria-label={paused ? 'Play' : 'Pause'}
        >
          {paused ? <Play className="w-3.5 h-3.5 text-white ml-0.5" /> : <Pause className="w-3.5 h-3.5 text-white" />}
        </button>
      </div>

      {/* Eyebrow label top-left */}
      <div className="absolute top-6 lg:top-10 left-6 lg:left-10 z-20 text-white/70 text-[11px] uppercase tracking-[0.18em] font-medium">
        — {t.carousel.label}
      </div>
    </section>
  )
}

function SlideMedia({ slide, active }) {
  const { media } = slide

  if (media?.video) {
    return (
      <video
        src={media.video}
        poster={media.poster || undefined}
        autoPlay={active}
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
    )
  }

  if (media?.poster) {
    return (
      <img
        src={media.poster}
        alt={slide.title.en}
        className="absolute inset-0 w-full h-full object-cover"
      />
    )
  }

  // Animated visual fallback — flowing nodes/grid on a colored background
  return <AnimatedFallback bg={slide.bg} accent={slide.accent} category={slide.category} />
}

function AnimatedFallback({ bg, accent, category }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: bg }}>
      {/* Layered gradients */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${accent}40 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(ellipse at 30% 80%, ${accent}30 0%, transparent 50%)`,
        }}
      />

      {/* Animated SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`line-${bg.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.8" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle grid */}
        <g opacity="0.08">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 50} x2="1600" y2={i * 50} stroke="white" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 32 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="900" stroke="white" strokeWidth="0.5" />
          ))}
        </g>

        {/* Animated flowing curves */}
        {[
          { d: 'M0,300 Q400,200 800,350 T1600,300', delay: 0 },
          { d: 'M0,500 Q400,650 800,500 T1600,550', delay: 1 },
          { d: 'M0,700 Q400,600 800,700 T1600,650', delay: 2 },
        ].map((curve, i) => (
          <g key={i}>
            <path d={curve.d} fill="none" stroke={accent} strokeOpacity="0.2" strokeWidth="1.5" />
            <path d={curve.d} fill="none" stroke={`url(#line-${bg.slice(1)})`} strokeWidth="2.5" strokeDasharray="6 200">
              <animate attributeName="stroke-dashoffset" values="0;-206" dur="6s" begin={`${curve.delay}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}

        {/* Floating dots */}
        {[
          { cx: 400, cy: 300, r: 4, dur: 3 },
          { cx: 800, cy: 450, r: 5, dur: 4 },
          { cx: 1200, cy: 350, r: 3, dur: 3.5 },
          { cx: 600, cy: 600, r: 4, dur: 4.2 },
          { cx: 1100, cy: 650, r: 5, dur: 3.8 },
        ].map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={accent} opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur={`${d.dur}s`} repeatCount="indefinite" />
            <animate attributeName="r" values={`${d.r};${d.r + 2};${d.r}`} dur={`${d.dur}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>

      {/* Category icon-text top right */}
      <div className="absolute top-6 right-6 text-white/30 font-mono text-[11px] tracking-widest uppercase">
        {category}_SYS.RUN
      </div>
    </div>
  )
}
