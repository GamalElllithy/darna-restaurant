import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'

export default function SectionHead({
  eyebrow,
  title,
  body,
  align = 'center',
  dark = false,
}: {
  eyebrow: string
  title: string
  body?: string
  align?: 'center' | 'start'
  dark?: boolean
}) {
  useTranslation()
  return (
    <div className={`${align === 'center' ? 'text-center mx-auto' : 'text-start'} max-w-2xl`}>
      <Reveal>
        <p className={`eyebrow text-xs ${dark ? 'text-gold' : 'text-terra'}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`font-display mt-4 text-4xl sm:text-5xl font-semibold leading-tight ${dark ? 'text-cream' : 'text-date'}`}>
          {title}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.16}>
          <p className={`mt-5 leading-relaxed ${dark ? 'text-cream/75' : 'text-date/70'}`}>{body}</p>
        </Reveal>
      )}
    </div>
  )
}
