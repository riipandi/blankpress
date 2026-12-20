import { useI18n, useSite, withBase } from '@rspress/core/runtime'
import { Link } from '@rspress/core/theme-original'
import type { CSSProperties } from 'react'
import { ExternalIndicator, isExternalLink } from './external'
import { useLocalePath } from './localePath'
import { useHasSidebar, useSiteNav, type NavSection } from './siteNav'

const repo = 'https://github.com/riipandi/blankpress'
const LONG_SECTION = 7
const isLong = (section: NavSection) => section.links.length >= LONG_SECTION

function Brand({ tagline }: { tagline?: boolean }) {
  const t = useI18n()
  const { site } = useSite()
  const path = useLocalePath()
  return (
    <div className='bp-sitefooter__brand'>
      <Link href={path('/')} className='bp-sitefooter__logo' aria-label={t('footerHome')}>
        <img
          src={withBase('/logo.svg')}
          alt=''
          width='24'
          height='24'
          className='bp-sitefooter__logo-light'
        />
        <img
          src={withBase('/logo-dark.svg')}
          alt=''
          width='24'
          height='24'
          className='bp-sitefooter__logo-dark'
        />
        {site.title}
      </Link>
      {tagline ? <p>{t('footerTagline')}</p> : null}
    </div>
  )
}

function Legal() {
  return (
    <div className='bp-sitefooter__legal'>
      <p>
        Copyright &copy; 2026 Aris Ripandi. Licensed under{' '}
        <a href={`${repo}/blob/main/LICENSE`} target='_blank' rel='noopener noreferrer'>
          MIT
          <ExternalIndicator />
        </a>
        .
      </p>
    </div>
  )
}

export function SiteFooter() {
  const t = useI18n()
  const { primary, sections, github } = useSiteNav()
  const slim = useHasSidebar()
  const githubLink = github ? (
    <a href={github} target='_blank' rel='noopener noreferrer'>
      {t('footerGithub')}
      <ExternalIndicator />
    </a>
  ) : null

  if (slim) {
    return (
      <footer className='bp-sitefooter bp-sitefooter--slim'>
        <div className='bp-sitefooter__main'>
          <Brand />
          <nav className='bp-sitefooter__links' aria-label={t('footerNav')}>
            {primary.map((item) => (
              <Link key={item.link} href={item.link}>
                {item.text}
                {isExternalLink(item.link) ? <ExternalIndicator /> : null}
              </Link>
            ))}
            {githubLink}
          </nav>
        </div>
        <Legal />
      </footer>
    )
  }

  return (
    <footer className='bp-sitefooter'>
      <div className='bp-sitefooter__main'>
        <Brand tagline />
        <nav
          className='bp-sitefooter__cols'
          aria-label={t('footerNav')}
          style={{ '--bp-cols': sections.length + sections.filter(isLong).length } as CSSProperties}
        >
          {sections.map((section) => (
            <div
              key={section.title}
              className={
                isLong(section)
                  ? 'bp-sitefooter__col bp-sitefooter__col--long'
                  : 'bp-sitefooter__col'
              }
            >
              <h2>{section.title}</h2>
              <ul>
                {section.links.map((item) => (
                  <li key={item.link}>
                    <Link href={item.link}>
                      {item.text}
                      {isExternalLink(item.link) ? <ExternalIndicator /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <Legal />
    </footer>
  )
}
