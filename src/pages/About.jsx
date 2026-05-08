import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { useLang } from '../i18n/LangContext.jsx'
import { team } from '../data/content.js'
import { useReveal } from '../hooks/useReveal.js'

export default function About() {
  const { t, lang } = useLang()

  return (
    <div>
      {/* HERO */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="eyebrow mb-6 animate-fadeIn">— {t.about.hero.eyebrow}</div>
        <h1 className="headline text-5xl md:text-7xl lg:text-[7rem] max-w-5xl mb-12 animate-fadeUp">
          {t.about.hero.heading}
        </h1>
        <p className="text-xl text-ink/65 max-w-2xl leading-relaxed animate-fadeUp" style={{ animationDelay: '0.15s' }}>
          {t.about.hero.sub}
        </p>
      </section>

      {/* STORY */}
      <Story />

      {/* VALUES */}
      <Values />

      {/* TEAM */}
      <Team />

      {/* PARTNERSHIP */}
      <Partnership />

      {/* CTA */}
      <CTABottom />
    </div>
  )
}

function Story() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-t border-line bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="eyebrow mb-3">— {t.about.story.eyebrow}</div>
            <h2 className="headline text-3xl md:text-4xl lg:text-5xl sticky top-32">
              {t.about.story.heading}
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6">
            {t.about.story.body.map((p, i) => (
              <p key={i} className="text-lg text-ink/70 leading-relaxed">{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Values() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="mb-16">
          <div className="eyebrow mb-3">— {t.about.values.eyebrow}</div>
          <h2 className="headline text-4xl md:text-5xl lg:text-6xl max-w-3xl">
            {t.about.values.heading}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {t.about.values.items.map((v, i) => (
            <div key={i} className="p-8 lg:p-10 rounded-2xl bg-cream hover:bg-sand transition-colors">
              <div className="font-mono text-xs text-ink/50 mb-6">0{i + 1}</div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">{v.title}</h3>
              <p className="text-ink/65 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  const { t, lang } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-t border-line bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-3">— {t.about.team.eyebrow}</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6">
              {t.about.team.heading}
            </h2>
            <p className="text-lg text-ink/65 max-w-xl">{t.about.team.sub}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <div key={i} className="group">
              <div className="aspect-[4/5] rounded-2xl bg-sand mb-5 overflow-hidden relative">
                {m.avatar ? (
                  <img src={m.avatar} alt={m.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-7xl font-semibold text-ink/15 tracking-tight">
                      {m.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs text-ink/60 bg-paper/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <MapPin className="w-3 h-3" />
                  {m.location}
                </div>
              </div>
              <h3 className="text-xl font-semibold tracking-tight mb-1">{m.name}</h3>
              <div className="text-sm text-ink/60 mb-3">{m.role[lang]}</div>
              <p className="text-sm text-ink/55 leading-relaxed">{m.bio[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partnership() {
  const { t } = useLang()
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="rounded-3xl bg-ink text-paper p-10 lg:p-20 relative overflow-hidden">
          <div className="relative max-w-3xl">
            <div className="eyebrow mb-3 text-paper/50">— {t.about.partnership.eyebrow}</div>
            <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6">
              {t.about.partnership.heading}
            </h2>
            <p className="text-lg text-paper/75 leading-relaxed mb-12 max-w-2xl">
              {t.about.partnership.body}
            </p>
            <div className="flex items-center gap-3">
              {[0, 1, 2].map(i => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-paper" />
                  {i < 2 && <div className="w-12 h-px bg-paper/40" />}
                </div>
              ))}
              <div className="ml-3 text-xs text-paper/50 font-mono uppercase tracking-wider">Equal shares</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTABottom() {
  const { t } = useLang()
  return (
    <section className="border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-32 text-center">
        <h2 className="headline text-4xl md:text-5xl lg:text-6xl mb-6 max-w-3xl mx-auto">
          {t.cta.heading}
        </h2>
        <p className="text-lg text-ink/65 max-w-xl mx-auto mb-10">{t.cta.sub}</p>
        <Link to="/#contact" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-paper font-medium hover:bg-ink-soft transition-colors">
          {t.cta.button}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
