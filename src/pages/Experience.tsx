import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { Users, DoorClosed, LayoutGrid, Sparkles } from 'lucide-react'
import { srcSet } from '../lib/imgset'

export default function Experience() {
  const { t } = useTranslation()
  const items = t('experiencePage.items', { returnObjects: true }) as { key: string; name: string; desc: string }[]
  const imgs: Record<string, string> = {
    family: 'images/family.webp',
    private: 'images/interior.webp',
    group: 'images/table2.webp',
    occasions: 'images/gathering.webp',
  }
  const icons = [Users, DoorClosed, LayoutGrid, Sparkles]

  return (
    <main className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={t('experiencePage.eyebrow')} title={t('experiencePage.title')} body={t('experiencePage.p')} />
      </div>

      <div className="mx-auto mt-16 max-w-7xl space-y-20 px-5 pb-28 sm:px-8">
        {items.map((item, i) => {
          const Icon = icons[i] ?? Users
          return (
            <Reveal key={item.key}>
              <div className={`grid items-stretch gap-0 overflow-hidden rounded-3xl bg-sand/60 lg:grid-cols-2`}>
                <div className={`relative min-h-72 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img decoding="async" src={imgs[item.key]} srcSet={srcSet(imgs[item.key])} sizes="100vw" alt={item.name} className="absolute inset-0 img-cover" loading="lazy" />
                </div>
                <div className={`flex flex-col justify-center p-8 sm:p-14 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terra/10 text-terra">
                    <Icon size={22} />
                  </div>
                  <h2 className="font-display mt-6 text-3xl sm:text-4xl font-semibold text-date">{item.name}</h2>
                  <p className="mt-4 leading-loose text-date/70">{item.desc}</p>
                  <Link to="/reservations" className="mt-8 inline-flex w-fit rounded-full border border-terra px-7 py-3 text-sm font-semibold text-terra transition-colors hover:bg-terra hover:text-cream">
                    {t('experiencePage.cta')}
                  </Link>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </main>
  )
}
