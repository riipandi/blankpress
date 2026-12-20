import { normalizeImagePath, useFrontmatter, useI18n } from '@rspress/core/runtime'
import { Link, renderHtmlOrText } from '@rspress/core/theme-original'
import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import { ExternalIndicator, isExternalLink } from './external'
import { useLocalePath } from './localePath'

const iconProps = {
  viewBox: '0 0 16 16',
  width: 16,
  height: 16,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
} as const

const Arrow = () => (
  <svg {...iconProps}>
    <path d='M3 8h10M9 4l4 4-4 4' />
  </svg>
)

function SiteLink({
  href,
  className,
  children,
  arrow
}: {
  href: string
  className?: string
  children: ReactNode
  arrow?: boolean
}) {
  const path = useLocalePath()
  if (isExternalLink(href)) {
    return (
      <a href={href} className={className} target='_blank' rel='noopener noreferrer'>
        {children}
        <ExternalIndicator />
      </a>
    )
  }
  return (
    <Link href={path(href)} className={className}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  )
}

function HomeMarkdown() {
  const t = useI18n()
  const { frontmatter } = useFrontmatter()
  const path = useLocalePath()
  const hero = frontmatter?.hero
  const features = frontmatter?.features ?? []
  const lines: string[] = []

  if (hero) {
    if (hero.name) {
      lines.push(`# ${hero.name}`, '')
    }
    if (hero.text) {
      lines.push(hero.text, '')
    }
    if (hero.tagline) {
      lines.push(`> ${hero.tagline}`, '')
    }
    if (hero.actions && hero.actions.length > 0) {
      lines.push(
        hero.actions
          .map(
            (action) =>
              `[${action.text}](${isExternalLink(action.link) ? action.link : path(action.link)})`
          )
          .join(' | '),
        ''
      )
    }
  }
  if (features.length > 0) {
    lines.push(`## ${t('homeFeatures')}`, '')
    for (const feature of features) {
      const icon = feature.icon ? `${feature.icon} ` : ''
      const title = feature.link
        ? `[${icon}**${feature.title}**](${isExternalLink(feature.link) ? feature.link : path(feature.link)})`
        : `${icon}**${feature.title}**`
      lines.push(`- ${title}: ${feature.details}`)
    }
    lines.push('')
  }
  return <>{lines.join('\n')}</>
}

function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current
    if (
      !host ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const targets = Array.from(host.querySelectorAll<HTMLElement>('.bp-section'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('bp-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    )
    for (const el of targets) {
      el.classList.add('bp-reveal')
      observer.observe(el)
    }
    return () => {
      observer.disconnect()
      for (const el of targets) el.classList.remove('bp-reveal', 'bp-in')
    }
  }, [root])
}

export function Home() {
  const t = useI18n()
  const { frontmatter } = useFrontmatter()
  const home = useRef<HTMLDivElement>(null)
  useReveal(home)

  if (import.meta.env.SSG_MD) return <HomeMarkdown />

  const hero = frontmatter?.hero
  const features = frontmatter?.features ?? []
  const image = hero?.image
  const imageSrc =
    typeof image?.src === 'string' ? image.src : (image?.src?.light ?? image?.src?.dark)

  return (
    <div className='bp-home' ref={home}>
      {hero ? (
        <section className='bp-hero bp-wrap' aria-labelledby='bp-hero-title'>
          <div className='bp-hero__copy'>
            <h1 id='bp-hero-title' className='bp-hero__title'>
              {hero.name ? (
                <span className='bp-hero__line' {...renderHtmlOrText(hero.name)} />
              ) : null}
              {hero.text ? (
                <span
                  className='bp-hero__line bp-hero__line--accent'
                  {...renderHtmlOrText(hero.text)}
                />
              ) : null}
            </h1>
            {hero.tagline ? (
              <p className='bp-hero__tagline' {...renderHtmlOrText(hero.tagline)} />
            ) : null}
            {hero.actions && hero.actions.length > 0 ? (
              <div className='bp-hero__actions'>
                {hero.actions.map((action) => (
                  <SiteLink
                    key={action.link}
                    href={action.link}
                    className={`bp-btn ${action.theme === 'brand' ? 'bp-btn--brand' : 'bp-btn--alt'}`}
                    arrow={action.theme === 'brand'}
                  >
                    {action.text}
                  </SiteLink>
                ))}
              </div>
            ) : null}
          </div>
          {imageSrc ? (
            <figure className='bp-hero__art'>
              <img
                className='bp-hero__art-image'
                src={normalizeImagePath(imageSrc)}
                alt={image?.alt ?? ''}
                width='1280'
                height='1214'
                decoding='async'
              />
            </figure>
          ) : null}
        </section>
      ) : null}

      {features.length > 0 ? (
        <section className='bp-section bp-wrap' aria-labelledby='bp-features-title'>
          <h2 id='bp-features-title' className='bp-section__title'>
            {t('homeFeatures')}
          </h2>
          <ul className='bp-features'>
            {features.map((feature) => (
              <li key={feature.title} className='bp-feature'>
                <h3 className='bp-feature__title'>
                  {feature.icon ? (
                    <span
                      className='bp-feature__icon'
                      aria-hidden='true'
                      {...renderHtmlOrText(feature.icon)}
                    />
                  ) : null}
                  {feature.title}
                </h3>
                <p className='bp-feature__text' {...renderHtmlOrText(feature.details)} />
                <p className='bp-feature__links'>
                  {feature.link ? (
                    <SiteLink href={feature.link} arrow>
                      {t('homeLearnMore')}
                    </SiteLink>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
