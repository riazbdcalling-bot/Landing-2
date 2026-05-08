import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLang } from '../i18n/LangContext.jsx'

export default function Navbar() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = 'text-sm text-ink/70 hover:text-ink transition-colors font-medium'

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-200 ${scrolled ? 'bg-paper/85 backdrop-blur-md border-b border-line' : 'bg-transparent'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-full bg-ink flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-paper group-hover:scale-110 transition-transform" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight">Studio Nova</span>
        </Link>

        <div className="hidden md:flex items-center gap-9">
          <Link to="/" className={linkClass}>{t.nav.home}</Link>
          <a href="/#work" className={linkClass}>{t.nav.work}</a>
          <a href="/#services" className={linkClass}>{t.nav.services}</a>
          <Link to="/about" className={linkClass}>{t.nav.about}</Link>
          <a href="/#contact" className={linkClass}>{t.nav.contact}</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink/40 hover:bg-ink/5 transition-all text-xs font-medium tracking-wider"
            aria-label="Switch language"
          >
            {t.nav.langLabel}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-paper">
          <div className="px-6 py-6 flex flex-col gap-5 text-base">
            <Link to="/" className={linkClass}>{t.nav.home}</Link>
            <a href="/#work" className={linkClass}>{t.nav.work}</a>
            <a href="/#services" className={linkClass}>{t.nav.services}</a>
            <Link to="/about" className={linkClass}>{t.nav.about}</Link>
            <a href="/#contact" className={linkClass}>{t.nav.contact}</a>
          </div>
        </div>
      )}
    </nav>
  )
}
