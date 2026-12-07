import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { WHATSAPP_NUMBER } from '../lib/data'
import { CheckCircle2 } from 'lucide-react'
import { srcSet } from '../lib/imgset'

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8).regex(/^[+0-9][0-9\s-]{7,}$/),
  guests: z.coerce.number().int().min(1).max(30),
  date: z.string().min(1),
  time: z.string().min(1),
  type: z.enum(['table', 'family', 'private', 'occasion']),
  occasion: z.string().optional(),
  notes: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export default function Reservations() {
  const { t, i18n } = useTranslation()
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'table', guests: 2 },
  })

  const type = watch('type')
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  const onSubmit = (v: FormValues) => {
    const isAr = i18n.language === 'ar'
    const lines = [
      t('reservePage.waMessage'),
      `${isAr ? 'الاسم' : 'Name'}: ${v.name}`,
      `${isAr ? 'الموبايل' : 'Phone'}: ${v.phone}`,
      `${isAr ? 'الضيوف' : 'Guests'}: ${v.guests}`,
      `${isAr ? 'اليوم' : 'Date'}: ${v.date}`,
      `${isAr ? 'الساعة' : 'Time'}: ${v.time}`,
      `${isAr ? 'النوع' : 'Type'}: ${t(`reservePage.types.${v.type}`)}`,
      v.occasion ? `${isAr ? 'المناسبة' : 'Occasion'}: ${v.occasion}` : null,
      v.notes ? `${isAr ? 'ملاحظات' : 'Notes'}: ${v.notes}` : null,
    ].filter(Boolean)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
    setSent(true)
  }

  const err = (key: keyof FormValues) =>
    errors[key] ? (
      <p className="mt-1.5 text-xs font-medium text-terra">
        {key === 'name' && t('reservePage.errors.name')}
        {key === 'phone' && t('reservePage.errors.phone')}
        {key === 'date' && t('reservePage.errors.date')}
        {key === 'time' && t('reservePage.errors.time')}
        {key === 'guests' && t('reservePage.errors.guests')}
      </p>
    ) : null

  return (
    <main className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={t('reservePage.eyebrow')} title={t('reservePage.title')} body={t('reservePage.p')} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-5 lg:gap-20">
        <Reveal className="lg:col-span-3">
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 sm:grid-cols-2" noValidate>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.name')}</label>
              <input className="field" placeholder={t('reservePage.namePh')} {...register('name')} />
              {err('name')}
            </div>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.phone')}</label>
              <input className="field" dir="ltr" placeholder={t('reservePage.phonePh')} {...register('phone')} />
              {err('phone')}
            </div>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.guests')}</label>
              <input className="field" type="number" min={1} max={30} {...register('guests')} />
              {err('guests')}
            </div>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.type')}</label>
              <select className="field" {...register('type')}>
                {(['table', 'family', 'private', 'occasion'] as const).map((k) => (
                  <option key={k} value={k}>{t(`reservePage.types.${k}`)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.date')}</label>
              <input className="field" type="date" min={today} {...register('date')} />
              {err('date')}
            </div>
            <div>
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.time')}</label>
              <input className="field" type="time" min="12:00" max="23:59" {...register('time')} />
              {err('time')}
            </div>
            {type === 'occasion' && (
              <div className="sm:col-span-2">
                <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.occasionLabel')}</label>
                <input className="field" placeholder={t('reservePage.occasionPh')} {...register('occasion')} />
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="eyebrow text-[0.65rem] text-date/60">{t('reservePage.notes')}</label>
              <textarea className="field resize-none" rows={3} placeholder={t('reservePage.notesPh')} {...register('notes')} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="w-full rounded-full bg-terra py-4 text-sm font-bold text-cream transition-all hover:bg-date sm:w-auto sm:px-14">
                {t('reservePage.submit')}
              </button>
              {sent && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-olive">
                  <CheckCircle2 size={16} />
                  {t('reservePage.success')}
                </p>
              )}
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-2">
          <div className="arch aspect-[3/4] overflow-hidden">
            <img decoding="async" loading="lazy" src="images/tea.webp" srcSet={srcSet('images/tea.webp')} sizes="100vw" alt="" className="img-cover" />
          </div>
          <div className="mt-6 rounded-2xl bg-sand/60 p-6">
            <p className="eyebrow text-[0.65rem] text-terra">{t('footer.hoursTitle')}</p>
            <p className="mt-2 text-sm font-medium text-date/80">{t('footer.hours')}</p>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
