import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu as MenuIcon, X } from 'lucide-react'

export default function Nav() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  const toggleLang = () => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/menu', label: t('nav.menu') },
    { to: '/story', label: t('nav.story') },
    { to: '/experience', label: t('nav.experience') },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(73,51,38,0.08)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-date">DARNA</span>
            <span className="text-terra text-sm font-medium">دارنا</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-terra ${isActive ? 'text-terra' : 'text-date/80'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="rounded-full border border-gold/60 px-3.5 py-1.5 text-xs font-semibold text-date hover:bg-gold/15 transition-colors"
            >
              {t('common.langToggle')}
            </button>
            <Link
              to="/reservations"
              className="hidden sm:inline-flex rounded-full bg-terra px-5 py-2.5 text-sm font-semibold text-cream hover:bg-date transition-colors"
            >
              {t('nav.reserve')}
            </Link>
            <button
              className="lg:hidden text-date p-2"
              onClick={() => setOpen(!open)}
              aria-label="menu"
            >
              {open ? <X size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-cream border-t border-date/10">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="text-base font-medium text-date">
                {l.label}
              </NavLink>
            ))}
            <Link to="/reservations" className="rounded-full bg-terra px-5 py-3 text-center text-sm font-semibold text-cream">
              {t('nav.reserve')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
