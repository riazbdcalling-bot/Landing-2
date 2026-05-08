import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Bot, Workflow, MessagesSquare } from 'lucide-react'
import { useLang } from '../i18n/LangContext.jsx'
import { projects } from '../data/content.js'
import HeroCarousel from '../components/HeroCarousel.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { useReveal } from '../hooks/useReveal.js'

const SERVICE_ICONS = [Bot, Workflow, MessagesSquare]

export default function Home() {
  const { t, lang } = useLang()

  return (
    <div>
      {/* ─── HERO STATEMENT ─────────────────────────────────────────── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <h1 className="headline text-5xl md:text-7xl lg:text-[7.5rem] max-w-5xl animate-fadeUp">
          {t.hero.heading}
        </h1>
        <div className="grid md:grid-cols-12 gap-6 mt-12">
          <div className="md:col-span-5 md:col-start-7">
            <p className="text-lg text-ink/70 leading-relaxed mb-8 animate-fadeUp" style={{ animationDelay: '0.15s' }}>
              {t.hero.sub}
            </p>
            <div className="flex flex-wrap gap-3 animate-fadeUp" style={{ animationDelay: '0.3s' }}>
              <a href="#work" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-sm font-medium hover:bg-ink-soft transition-colors">
                {t.hero.cta1}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink/20 hover:border-ink hover:bg-ink/5 text-sm font-medium transition-all">
                {t.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HERO CAROUSEL (the centerpiece) ─────────────────────────── */}
      <HeroCarousel />

      {/* ─── STATS STRIP ─────────────────────────────────────────────── */}
      <Stats />

      {/* ─── SERVICES ────────────────────────────────────────────────── */}
      <Services />

      {/* ─── WORK GRID ───────────────────────────────────────────────── */}
      <WorkGrid />

      {/* ─── PROCESS ─────────────────────────────────────────────────── */}
      <Process />

      {/* ─── CTA ─────────────────────────────────────────────────────── */}
      <CTA />
    </div>
  )
}

// ─── Sections ────────────────────────────────────────────────────────────────

function Stats() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-y border-line bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="eyebrow mb-10">— {t.stats.eyebrow}</div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
          {t.stats.items.map((s, i) => (
            <div key={i}>
              <div className="text-5xl lg:text-7xl font-semibold tracking-tight mb-3" style={{ letterSpacing: '-0.04em' }}>
                {s.num}
              </div>
              <div className="text-sm text-ink/60">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section id="services" ref={ref} className="reveal max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid md:grid-cols-12 gap-10 mb-16">
        <div className="md:col-span-4">
          <div className="eyebrow mb-3">— {t.services.eyebrow}</div>
        </div>
        <div className="md:col-span-8">
          <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6">
            {t.services.heading}
          </h2>
          <p className="text-lg text-ink/60 max-w-xl">{t.services.sub}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {t.services.items.map((s, i) => {
          const Icon = SERVICE_ICONS[i]
          return (
            <div
              key={i}
              className="group p-8 lg:p-10 rounded-2xl bg-cream hover:bg-sand transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-ink text-paper flex items-center justify-center mb-8">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">{s.title}</h3>
              <p className="text-ink/65 leading-relaxed">{s.desc}</p>
              <div className="mt-8 font-mono text-xs text-ink/40">0{i + 1}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function WorkGrid() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section id="work" ref={ref} className="reveal border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-4">
            <div className="eyebrow mb-3">— {t.work.eyebrow}</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6">
              {t.work.heading}
            </h2>
            <p className="text-lg text-ink/60 max-w-xl">{t.work.sub}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {projects.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-t border-line bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-3">— {t.process.eyebrow}</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="headline text-4xl md:text-5xl lg:text-6xl">
              {t.process.heading}
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.process.steps.map((step, i) => (
            <div key={i} className="relative p-7 rounded-2xl bg-paper border border-line hover:border-ink/30 transition-colors">
              <div className="font-mono text-xs text-ink/50 mb-6">{step.num}</div>
              <h3 className="text-xl font-semibold mb-3 tracking-tight">{step.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section id="contact" ref={ref} className="reveal border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="rounded-3xl bg-ink text-paper p-10 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-paper/[0.04] blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6">
              {t.cta.heading}
            </h2>
            <p className="text-lg text-paper/70 mb-10 max-w-xl">{t.cta.sub}</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="mailto:hello@studionova.dev" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-paper text-ink font-medium hover:bg-cream transition-colors">
                {t.cta.button}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="mailto:hello@studionova.dev" className="text-paper/80 hover:text-paper text-sm font-mono">
                hello@studionova.dev
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
