import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n/LangContext.jsx'

export default function ProjectCard({ project }) {
  const { lang } = useLang()
  const { media, bg, accent } = project

  return (
    <article className="group cursor-pointer">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-ink mb-5">
        {media?.video ? (
          <video
            src={media.video}
            poster={media.poster || undefined}
            autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : media?.poster ? (
          <img
            src={media.poster}
            alt={project.title[lang]}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <CardFallback bg={bg} accent={accent} category={project.category} />
        )}

        {/* Top tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-ink text-[10px] uppercase tracking-wider font-medium">
            {project.category}
          </span>
        </div>

        {/* Year top right */}
        <div className="absolute top-4 right-4 z-10 text-white/80 text-[11px] font-mono">
          {project.year}
        </div>

        {/* Hover arrow */}
        <div className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-wider text-ink/50 mb-2 font-medium">
          {project.flag} {project.client} · {project.region}
        </div>
        <h3 className="text-xl font-semibold tracking-tight mb-2 group-hover:text-ink/70 transition-colors">
          {project.title[lang]}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map(s => (
              <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-cream text-ink/70 font-mono">{s}</span>
            ))}
          </div>
          <div className="text-xs font-mono text-emerald-700">{project.metric[lang]}</div>
        </div>
      </div>
    </article>
  )
}

function CardFallback({ bg, accent, category }) {
  return (
    <div className="absolute inset-0" style={{ background: bg }}>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 60% 50%, ${accent}40 0%, transparent 60%)`,
        }}
      />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice">
        <g opacity="0.1">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 45} x2="600" y2={i * 45} stroke="white" strokeWidth="0.5" />
          ))}
        </g>
        {[
          { d: 'M0,180 Q200,120 400,200 T800,180', delay: 0 },
          { d: 'M0,300 Q200,360 400,290 T800,330', delay: 1.5 },
        ].map((curve, i) => (
          <g key={i}>
            <path d={curve.d} fill="none" stroke={accent} strokeOpacity="0.3" strokeWidth="1.5" />
            <path d={curve.d} fill="none" stroke={accent} strokeOpacity="0.9" strokeWidth="2" strokeDasharray="4 100">
              <animate attributeName="stroke-dashoffset" values="0;-104" dur="5s" begin={`${curve.delay}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}
        <circle cx="450" cy="200" r="4" fill={accent}>
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="200" cy="320" r="3" fill={accent}>
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="absolute bottom-4 left-4 text-white/40 font-mono text-[10px] tracking-widest uppercase">
        {category}
      </div>
    </div>
  )
}
