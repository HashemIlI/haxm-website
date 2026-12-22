import type { I18nClient } from '@payloadcms/translations'
import { FileText, House, Image as ImageIcon, Inbox, LayoutGrid, Settings, SquareArrowOutUpRight } from 'lucide-react'
import type { Payload } from 'payload'
import React from 'react'

import { adminTexts, pick } from '@/fields/adminTexts'
import { emailIsSetUp } from '@/lib/email'

type Props = { payload: Payload; i18n: I18nClient }

/**
 * The first thing on the dashboard: big links to the places editors use most,
 * how many temporary pictures are left and how many client messages are new.
 * Until the site can send email, it also says what "Forgot password" still needs: without it, a
 * forgotten password would lock the owner out.
 */
export const Welcome = async ({ payload, i18n }: Props) => {
  const t = (key: keyof typeof adminTexts) => pick(adminTexts[key], i18n.language)
  const admin = payload.config.routes.admin
  const [placeholders, newLeads] = await Promise.all([
    payload.count({ collection: 'media', where: { isPlaceholder: { equals: true } } }).then((r) => r.totalDocs).catch(() => 0),
    payload.count({ collection: 'leads', where: { status: { equals: 'new' } } }).then((r) => r.totalDocs).catch(() => 0),
  ])
  const siteURL = i18n.language === 'en' ? '/en' : '/ar'

  const cards = [
    { href: `${admin}/globals/homepage`, icon: House, title: t('homepage'), hint: t('homepageHint'), main: true },
    { href: `${admin}/globals/site-settings`, icon: Settings, title: t('settings'), hint: t('settingsHint') },
    { href: `${admin}/collections/pages`, icon: FileText, title: t('pages'), hint: t('pagesHint') },
    { href: `${admin}/collections/services`, icon: LayoutGrid, title: t('content'), hint: t('contentHint') },
    {
      href: placeholders ? `${admin}/collections/media?where[isPlaceholder][equals]=true&sort=slot` : `${admin}/collections/media`,
      icon: ImageIcon,
      title: t('media'),
      hint: t('mediaHint'),
      badge: placeholders ? `${placeholders} ${t('placeholdersLeft')}` : undefined,
    },
    {
      href: `${admin}/collections/leads`,
      icon: Inbox,
      title: t('leads'),
      hint: t('leadsHint'),
      badge: newLeads ? `${newLeads} ${t('newLeads')}` : undefined,
    },
  ]

  return (
    <section className="haxm-welcome" aria-labelledby="haxm-welcome-title">
      <div className="haxm-welcome__head">
        <div>
          <h2 id="haxm-welcome-title">{t('welcomeTitle')}</h2>
          <p>{t('welcomeIntro')}</p>
        </div>
        <a className="haxm-welcome__site" href={siteURL} target="_blank" rel="noopener noreferrer">
          <span>{t('viewSite')}</span>
          <SquareArrowOutUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
      {emailIsSetUp ? null : (
        <div className="haxm-welcome__notice">
          <strong>{t('emailOffTitle')}</strong>
          <p>{t('emailOff')}</p>
        </div>
      )}
      <ul className="haxm-welcome__cards">
        {cards.map(({ href, icon: Icon, title, hint, badge, main }) => (
          <li key={href}>
            <a href={href} className={`haxm-welcome__card${main ? ' haxm-welcome__card--main' : ''}`}>
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <strong>{title}</strong>
              <span>{hint}</span>
              {badge ? <em>{badge}</em> : null}
            </a>
          </li>
        ))}
      </ul>
      <details className="haxm-welcome__tips">
        <summary>{t('tipsTitle')}</summary>
        <ul>
          <li>{t('tipSections')}</li>
          <li>{t('tipPreview')}</li>
          <li>{t('tipPhotos')}</li>
          <li>{t('tipVideos')}</li>
        </ul>
      </details>
    </section>
  )
}
