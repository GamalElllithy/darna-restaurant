import { useEffect, useRef } from 'react'
import { gsap } from '../lib/anim'
import { srcSet } from '../lib/imgset'

export default function ArchImage({
  src,
  alt,
  className = '',
  ratio = 'aspect-[3/4]',
}: {
  src: string
  alt: string
  className?: string
  ratio?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        }
      )
      const img = el.querySelector('img')
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.25 },
          {
            scale: 1,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 82%' },
          }
        )
      }
    })
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref} className={`arch ${ratio} ${className}`} style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
      <img decoding="async" src={src} srcSet={srcSet(src)} sizes="100vw" alt={alt} className="img-cover" loading="lazy" />
    </div>
  )
}
