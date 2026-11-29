import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Phone, Mail, Clock } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../lib/data'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="relative bg-date text-cream overflow-hidden">
      <div className="absolute inset-0 geo-pattern opacity-[0.06] pattern-drift" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold tracking-wide">DARNA</span>
              <span className="text-gold text-sm">دارنا</span>
            </div>
            <p className="mt-3 max-w-sm text-cream/70 leading-relaxed">{t('footer.tagline')}</p>
          </div>
          <div>
            <h4 className="eyebrow text-xs text-gold mb-4">{t('footer.explore')}</h4>
            <ul className="space-y-2.5 text-cream/80">
              <li><Link className="hover:text-gold transition-colors" to="/menu">{t('nav.menu')}</Link></li>
              <li><Link className="hover:text-gold transition-colors" to="/story">{t('nav.story')}</Link></li>
              <li><Link className="hover:text-gold transition-colors" to="/experience">{t('nav.experience')}</Link></li>
              <li><Link className="hover:text-gold transition-colors" to="/reservations">{t('nav.reservations')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-xs text-gold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-2.5 text-cream/80">
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold shrink-0" />
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="hover:text-gold transition-colors" dir="ltr">+20 106 977 0082</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-gold shrink-0" />
                <a href="mailto:hello@darna.restaurant" className="hover:text-gold transition-colors">hello@darna.restaurant</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="text-gold shrink-0" />
                <span>{t('footer.hours')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
