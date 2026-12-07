import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import ArchImage from '../components/ArchImage'
import { srcSet } from '../lib/imgset'

export default function Story() {
  const { t } = useTranslation()
  const chapters = [
    { t: t('storyPage.ch1t'), b: t('storyPage.ch1'), img: 'images/spices.webp' },
    { t: t('storyPage.ch2t'), b: t('storyPage.ch2'), img: 'images/brass.webp' },
    { t: t('storyPage.ch3t'), b: t('storyPage.ch3'), img: 'images/table2.webp' },
  ]
  return (
    <main className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={t('storyPage.eyebrow')} title={t('storyPage.title')} body={t('storyPage.intro')} />
      </div>

      <div className="relative mx-auto mt-10 max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="arch aspect-[16/10] overflow-hidden">
            <img decoding="async" loading="lazy" src="images/door.webp" srcSet={srcSet('images/door.webp')} sizes="100vw" alt="" className="img-cover" />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-7xl space-y-28 px-5 py-28 sm:px-8">
        {chapters.map((c, i) => (
          <div key={i} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <Reveal>
                <span className="font-display text-6xl font-semibold text-gold/50">{String(i + 1).padStart(2, '0')}</span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-date">{c.t}</h2>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-5 leading-loose text-date/70">{c.b}</p>
              </Reveal>
            </div>
            <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
              <ArchImage src={c.img} alt={c.t} />
            </div>
          </div>
        ))}
      </div>

      <section className="relative overflow-hidden bg-date py-24">
        <div className="absolute inset-0">
          <img decoding="async" loading="lazy" src="images/lantern.webp" srcSet={srcSet('images/lantern.webp')} sizes="100vw" alt="" className="img-cover opacity-25" />
          <div className="absolute inset-0 bg-date/70" />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <p className="font-display text-3xl sm:text-4xl font-medium leading-relaxed text-cream">{t('storyPage.quote')}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link to="/reservations" className="mt-10 inline-flex rounded-full bg-terra px-10 py-4 text-sm font-bold text-cream transition-all hover:bg-cream hover:text-date">
              {t('nav.reserve')}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
