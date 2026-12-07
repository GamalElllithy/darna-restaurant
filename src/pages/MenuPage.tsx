import { useTranslation } from 'react-i18next'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { MENU, DISH_IMG } from '../lib/data'
import { Link } from 'react-router-dom'
import { srcSet } from '../lib/imgset'

export default function MenuPage() {
  const { t } = useTranslation()
  return (
    <main className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={t('menuPage.eyebrow')} title={t('menuPage.title')} body={t('menuPage.p')} />
      </div>

      <div className="mx-auto mt-16 max-w-7xl space-y-24 px-5 pb-28 sm:px-8">
        {MENU.map((section, si) => (
          <section key={section.id}>
            <Reveal>
              <div className="flex items-center gap-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-date whitespace-nowrap">
                  {t(`menuPage.sections.${section.id}`)}
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
                <span className="font-display text-lg text-gold">{String(si + 1).padStart(2, '0')}</span>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((key, i) => (
                <Reveal key={key} delay={i * 0.1}>
                  <article className="dish-card group">
                    <div className="arch aspect-[4/5] overflow-hidden bg-sand">
                      <img decoding="async" src={DISH_IMG[key]} srcSet={srcSet(DISH_IMG[key])} sizes="100vw" alt={t(`dishes.${key}.name`)} className="img-cover" loading="lazy" />
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-date">{t(`dishes.${key}.name`)}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-date/65">{t(`dishes.${key}.desc`)}</p>
                      </div>
                      <p className="shrink-0 font-display text-xl font-semibold text-terra">
                        {t(`dishes.${key}.price`)}
                        <span className="ms-1 text-xs font-medium text-date/50">{t('menuPage.currency')}</span>
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="relative overflow-hidden bg-olive py-20">
        <div className="absolute inset-0 geo-pattern opacity-10" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-cream">{t('homeReserve.title')}</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/reservations" className="mt-8 inline-flex rounded-full bg-cream px-10 py-4 text-sm font-bold text-olive transition-all hover:bg-date hover:text-cream">
              {t('nav.reserve')}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
