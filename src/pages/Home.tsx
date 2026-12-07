import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDown, MoveHorizontal } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/anim'
import Reveal from '../components/Reveal'
import ArchImage from '../components/ArchImage'
import SectionHead from '../components/SectionHead'
import { SIGNATURE, TABLE_SPOTS, GALLERY, DISH_IMG, type DishKey } from '../lib/data'
import { srcSet } from '../lib/imgset'

function Hero() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.14, ease: 'power4.out', delay: 0.25 })
      gsap.fromTo('.hero-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, delay: 0.9, ease: 'power3.out' })
      gsap.to('.hero-img', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-date">
      <div className="absolute inset-0">
        <img decoding="async" fetchPriority="high" src="images/hero.webp" srcSet={srcSet('images/hero.webp')} sizes="100vw" alt="" className="hero-img img-cover scale-110 opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-date/70 via-date/35 to-date/85" />
      </div>
      <div className="absolute inset-0 geo-pattern opacity-[0.07] pattern-drift" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 text-center sm:px-8">
        <p className="hero-fade eyebrow text-xs text-gold">{t('hero.eyebrow')}</p>
        <h1 className="font-display mt-6 text-5xl sm:text-7xl lg:text-8xl font-semibold leading-[1.05] text-cream">
          <span className="block overflow-hidden"><span className="hero-line block">{t('hero.titleA')}</span></span>
          <span className="block overflow-hidden"><span className="hero-line block text-sand">{t('hero.titleB')}</span></span>
        </h1>
        <p className="hero-fade mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-cream/80">{t('hero.subtitle')}</p>
        <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/reservations" className="rounded-full bg-terra px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-cream hover:text-date">
            {t('hero.cta')}
          </Link>
          <Link to="/menu" className="rounded-full border border-cream/40 px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:border-cream hover:bg-cream/10">
            {t('hero.ctaMenu')}
          </Link>
        </div>
      </div>
      <div className="hero-fade absolute bottom-8 inset-x-0 z-10 flex flex-col items-center gap-2 text-cream/60">
        <span className="text-xs">{t('hero.scroll')}</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  )
}

function Philosophy() {
  const { t } = useTranslation()
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHead align="start" eyebrow={t('philosophy.eyebrow')} title={t('philosophy.title')} />
          <Reveal delay={0.2}>
            <p className="mt-6 leading-loose text-date/75">{t('philosophy.p1')}</p>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-4 leading-loose text-date/75">{t('philosophy.p2')}</p>
          </Reveal>
          <Reveal delay={0.36}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-date/15 pt-8">
              {(['1', '2', '3'] as const).map((n) => (
                <div key={n}>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-terra">{t(`philosophy.stat${n}n`)}</p>
                  <p className="mt-1 text-xs sm:text-sm text-date/60">{t(`philosophy.stat${n}`)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="relative">
          <div className="absolute -top-10 -end-10 h-40 w-40 geo-pattern-fine opacity-40" aria-hidden="true" />
          <ArchImage src="images/table.webp" alt={t('philosophy.title')} />
          <Reveal delay={0.25} className="absolute -bottom-8 -start-4 sm:-start-10 w-40 sm:w-56">
            <div className="arch-soft aspect-square shadow-2xl shadow-date/25">
              <img decoding="async" src="images/mezze.webp" srcSet={srcSet('images/mezze.webp')} sizes="100vw" alt="" className="img-cover" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Signature() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const items = t('signature.items', { returnObjects: true }) as { name: string; desc: string }[]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>('.sig-slide')
      slides.forEach((slide, i) => {
        if (i === 0) return
        gsap.set(slide, { clipPath: 'inset(0% 0% 100% 0%)' })
      })
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: `+=${slides.length * 90}%`,
          pin: true,
          scrub: 0.6,
        },
      })
      slides.forEach((slide, i) => {
        if (i === 0) return
        tl.to(slide, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, i - 0.15)
        tl.fromTo(slide.querySelector('img'), { scale: 1.18 }, { scale: 1, ease: 'none', duration: 1 }, i - 0.15)
        tl.fromTo(slide.querySelector('.sig-caption'), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.4 }, i + 0.35)
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-date">
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionHead dark eyebrow={t('signature.eyebrow')} title={t('signature.title')} body={t('signature.hint')} />
      </div>
      <div ref={ref} className="relative mt-14 h-screen overflow-hidden">
        {SIGNATURE.map((s, i) => (
          <div key={i} className="sig-slide absolute inset-0">
            <img decoding="async" loading="lazy" src={s.img} srcSet={srcSet(s.img)} sizes="100vw" alt={items[i]?.name} className="img-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-date/90 via-date/25 to-date/30" />
            <div className="sig-caption absolute bottom-0 inset-x-0 pb-16 pt-32">
              <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="eyebrow text-xs text-gold">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display mt-3 text-4xl sm:text-6xl font-semibold text-cream">{items[i]?.name}</h3>
                <p className="mt-4 max-w-lg text-cream/80 leading-relaxed">{items[i]?.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Hospitality() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const steps = [
    { t: t('hospitality.s1t'), b: t('hospitality.s1'), img: 'images/tea.webp' },
    { t: t('hospitality.s2t'), b: t('hospitality.s2'), img: 'images/shared.webp' },
    { t: t('hospitality.s3t'), b: t('hospitality.s3'), img: 'images/dates.webp' },
  ]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hos-row').forEach((row) => {
        const img = row.querySelector('.hos-img')
        gsap.fromTo(
          img,
          { yPercent: -12 },
          { yPercent: 12, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } }
        )
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 geo-pattern-fine opacity-[0.05]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={t('hospitality.eyebrow')} title={t('hospitality.title')} />
        <div className="mt-20 space-y-24">
          {steps.map((s, i) => (
            <div key={i} className={`hos-row grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
              <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Reveal>
                  <div className="arch aspect-[4/5] max-w-md overflow-hidden">
                    <img decoding="async" src={s.img} srcSet={srcSet(s.img)} sizes="100vw" alt={s.t} className="hos-img img-cover scale-125" loading="lazy" />
                  </div>
                </Reveal>
              </div>
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <Reveal>
                  <span className="font-display text-7xl font-semibold text-gold/40">{String(i + 1).padStart(2, '0')}</span>
                </Reveal>
                <Reveal delay={0.1}>
                  <h3 className="font-display mt-4 text-3xl sm:text-4xl font-semibold text-date">{s.t}</h3>
                </Reveal>
                <Reveal delay={0.18}>
                  <p className="mt-5 max-w-md leading-loose text-date/70">{s.b}</p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Kitchen() {
  const { t } = useTranslation()
  const cards = [
    { img: 'images/oven.webp', label: t('kitchen.c1') },
    { img: 'images/chef.webp', label: t('kitchen.c2') },
    { img: 'images/baklava.webp', label: t('kitchen.c3') },
  ]
  return (
    <section className="bg-sand/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionHead align="start" eyebrow={t('kitchen.eyebrow')} title={t('kitchen.title')} />
          <Reveal delay={0.2}>
            <p className="leading-loose text-date/70">{t('kitchen.p')}</p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div className="dish-card group relative overflow-hidden rounded-2xl">
                <div className="aspect-[4/5]">
                  <img decoding="async" src={c.img} srcSet={srcSet(c.img)} sizes="100vw" alt={c.label} className="img-cover" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-date/80 to-transparent" />
                <p className="absolute bottom-5 start-5 end-5 text-cream font-semibold">{c.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ArabicTable() {
  const { t } = useTranslation()
  const [active, setActive] = useState<DishKey | null>(null)

  return (
    <section className="relative bg-date py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 geo-pattern opacity-[0.05] pattern-drift" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead dark eyebrow={t('arabicTable.eyebrow')} title={t('arabicTable.title')} body={t('arabicTable.p')} />
        <Reveal className="mt-14">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-gold/25 shadow-2xl shadow-black/40">
            <img decoding="async" loading="lazy" src="images/restaurant.webp" srcSet={srcSet('images/restaurant.webp')} sizes="100vw" alt={t('arabicTable.title')} className="h-[26rem] w-full object-cover sm:h-[32rem]" />
            <div className="absolute inset-0 bg-date/20" />
            {TABLE_SPOTS.map((s) => (
              <button
                key={s.key}
                className={`hotspot ${active === s.dishKey ? 'active' : ''}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => setActive(active === s.dishKey ? null : (s.dishKey as DishKey))}
                aria-label={s.dishKey ? t(`dishes.${s.dishKey}.name`) : s.key}
              >
                <span className="text-xs font-bold">+</span>
              </button>
            ))}
            {active && (
              <div className="absolute bottom-5 start-5 end-5 sm:end-auto sm:max-w-sm rounded-2xl bg-cream/95 p-5 backdrop-blur shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="arch-soft h-16 w-16 shrink-0 overflow-hidden">
                    <img decoding="async" loading="lazy" src={DISH_IMG[active]} srcSet={srcSet(DISH_IMG[active])} sizes="100vw" alt="" className="img-cover" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-semibold text-date">{t(`dishes.${active}.name`)}</h4>
                    <p className="text-sm text-date/65">{t(`dishes.${active}.price`)} {t('menuPage.currency')}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-date/75">{t(`dishes.${active}.desc`)}</p>
                <Link to="/menu" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-terra hover:text-date transition-colors">
                  {t('arabicTable.explore')}
                  <MoveHorizontal size={14} className="rtl:-scale-x-100" />
                </Link>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function TableForAll() {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-1 grid grid-cols-2 gap-5">
          <ArchImage src="images/family.webp" alt="" className="mt-10" />
          <ArchImage src="images/gathering.webp" alt="" />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHead align="start" eyebrow={t('tableForAll.eyebrow')} title={t('tableForAll.title')} body={t('tableForAll.p')} />
          <Reveal delay={0.25}>
            <Link to="/experience" className="mt-8 inline-flex rounded-full bg-olive px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-date">
              {t('tableForAll.cta')}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      const track = el.querySelector('.gal-track')
      if (!track) return
      const getAmount = () => track.scrollWidth - el.clientWidth
      gsap.to(track, {
        x: () => (document.documentElement.dir === 'rtl' ? getAmount() : -getAmount()),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${getAmount()}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-sand/50">
      <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <SectionHead eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} />
      </div>
      <div ref={ref} className="mt-12 flex h-screen flex-col justify-center overflow-hidden pb-24">
        <div className="gal-track flex w-max gap-5 px-5 sm:px-8">
          {GALLERY.map((g, i) => (
            <div key={i} className={`overflow-hidden ${i % 3 === 1 ? 'arch aspect-[3/4] w-64 sm:w-80' : 'rounded-2xl aspect-[4/5] w-72 sm:w-96'}`}>
              <img decoding="async" src={g} srcSet={srcSet(g)} sizes="100vw" alt="" className="img-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HomeReserve() {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden bg-terra py-24 sm:py-28">
      <div className="absolute inset-0 geo-pattern opacity-10 pattern-drift" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-xs text-cream/80">{t('homeReserve.eyebrow')}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl font-semibold text-cream">{t('homeReserve.title')}</h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-5 text-cream/85">{t('homeReserve.p')}</p>
        </Reveal>
        <Reveal delay={0.26}>
          <Link to="/reservations" className="mt-9 inline-flex rounded-full bg-cream px-10 py-4 text-sm font-bold text-terra transition-all hover:bg-date hover:text-cream">
            {t('homeReserve.cta')}
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Signature />
      <Hospitality />
      <Kitchen />
      <ArabicTable />
      <TableForAll />
      <Gallery />
      <HomeReserve />
    </main>
  )
}
