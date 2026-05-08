import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangContext.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-line bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 rounded-full bg-ink flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-paper" />
              </div>
              <span className="font-semibold text-[15px]">Studio Nova</span>
            </Link>
            <p className="text-ink/60 max-w-sm">{t.footer.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-4">Studio</div>
            <div className="flex flex-col gap-2.5 text-sm">
              <Link to="/" className="text-ink/70 hover:text-ink">{t.nav.home}</Link>
              <a href="/#work" className="text-ink/70 hover:text-ink">{t.nav.work}</a>
              <a href="/#services" className="text-ink/70 hover:text-ink">{t.nav.services}</a>
              <Link to="/about" className="text-ink/70 hover:text-ink">{t.nav.about}</Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="eyebrow mb-4">Contact</div>
            <a href="mailto:hello@studionova.dev" className="text-ink hover:text-ink/60 text-lg block mb-3">
              hello@studionova.dev
            </a>
            <div className="text-sm text-ink/60">{t.footer.built}</div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col md:flex-row gap-3 justify-between text-xs text-ink/50">
          <div>© {new Date().getFullYear()} Studio Nova. {t.footer.rights}</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink">LinkedIn</a>
            <a href="#" className="hover:text-ink">GitHub</a>
            <a href="#" className="hover:text-ink">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
