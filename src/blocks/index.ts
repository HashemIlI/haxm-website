import type { Block, Field } from 'payload'

import { anchorRow, sectionHeader } from '../fields/sectionHeader'
import { iconField } from '../fields/icon'
import { validateHref } from '../fields/validate'

const button = (name: string, label: { en: string; ar: string }): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', localized: true, admin: { width: '50%' } },
        {
          name: 'href',
          type: 'text',
          validate: validateHref,
          admin: { width: '50%', description: '#contact, #demo, a page like /about, or a full https:// link' },
        },
      ],
    },
  ],
})

const mainButton = { en: 'Main button', ar: 'الزر الرئيسي' }

const limitField: Field = {
  name: 'limit',
  type: 'number',
  defaultValue: 0,
  min: 0,
  admin: { description: '0 shows all published items, sorted by their order.' },
}

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: { en: 'Hero', ar: 'الواجهة' }, plural: { en: 'Hero', ar: 'الواجهة' } },
  fields: [
    anchorRow('top'),
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'headline', type: 'text', localized: true, required: true },
    { name: 'subheadline', type: 'textarea', localized: true },
    button('primary', mainButton),
    button('secondary', { en: 'Second button', ar: 'الزر الثاني' }),
    {
      name: 'showAnimatedLogo',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'The animated logo from the brand kit. It stops for visitors who turn off motion.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional picture shown beside the text, e.g. a product screenshot.' },
    },
    {
      name: 'highlights',
      type: 'array',
      maxRows: 4,
      admin: { description: 'Short facts under the buttons, e.g. "Arabic-first".' },
      fields: [{ name: 'text', type: 'text', localized: true, required: true }],
    },
  ],
}

export const ProblemBlock: Block = {
  slug: 'problem',
  interfaceName: 'ProblemBlock',
  labels: { singular: { en: 'Problem', ar: 'المشكلة' }, plural: { en: 'Problem', ar: 'المشكلة' } },
  fields: [
    ...sectionHeader({ anchor: 'problem' }),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
}

export const ServicesBlock: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: { en: 'Services', ar: 'الخدمات' }, plural: { en: 'Services', ar: 'الخدمات' } },
  fields: [...sectionHeader({ anchor: 'services' }), limitField],
}

export const LiveDemoBlock: Block = {
  slug: 'liveDemo',
  interfaceName: 'LiveDemoBlock',
  labels: { singular: { en: 'Live demo', ar: 'الديمو' }, plural: { en: 'Live demo', ar: 'الديمو' } },
  fields: [
    ...sectionHeader({ anchor: 'demo' }),
    {
      name: 'companyName',
      type: 'text',
      localized: true,
      admin: { description: 'The fictional company the demo answers for.' },
    },
    { name: 'disclaimer', type: 'text', localized: true },
    { name: 'inputPlaceholder', type: 'text', localized: true },
    { name: 'greeting', type: 'textarea', localized: true },
    { name: 'fallbackAnswer', type: 'textarea', localized: true, admin: { description: 'Used when no question matches.' } },
    {
      name: 'knowledge',
      type: 'array',
      labels: { singular: 'Answer', plural: 'Answers' },
      admin: {
        description:
          'Scripted answers. The demo matches the visitor’s words against the keywords and shows the answer with its source. Swap for a real API later.',
      },
      fields: [
        { name: 'question', type: 'text', localized: true, required: true, admin: { description: 'Shown as a suggestion chip.' } },
        { name: 'keywords', type: 'text', localized: true, admin: { description: 'Comma separated words that trigger this answer.' } },
        { name: 'answer', type: 'textarea', localized: true, required: true },
        { name: 'source', type: 'text', localized: true, admin: { description: 'e.g. Returns policy, page 2' } },
      ],
    },
  ],
}

export const HowWeWorkBlock: Block = {
  slug: 'howWeWork',
  interfaceName: 'HowWeWorkBlock',
  labels: { singular: { en: 'How we work', ar: 'طريقة العمل' }, plural: { en: 'How we work', ar: 'طريقة العمل' } },
  fields: [
    ...sectionHeader({ anchor: 'how-we-work' }),
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
}

export const SectorsBlock: Block = {
  slug: 'sectors',
  interfaceName: 'SectorsBlock',
  labels: { singular: { en: 'Sectors', ar: 'القطاعات' }, plural: { en: 'Sectors', ar: 'القطاعات' } },
  fields: [...sectionHeader({ anchor: 'sectors' }), limitField],
}

export const UseCasesBlock: Block = {
  slug: 'useCases',
  interfaceName: 'UseCasesBlock',
  labels: { singular: { en: 'Use cases', ar: 'حالات الاستخدام' }, plural: { en: 'Use cases', ar: 'حالات الاستخدام' } },
  fields: [
    ...sectionHeader({ anchor: 'use-cases' }),
    limitField,
    {
      type: 'row',
      fields: [
        { name: 'problemLabel', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'solutionLabel', type: 'text', localized: true, admin: { width: '33%' } },
        { name: 'resultLabel', type: 'text', localized: true, admin: { width: '33%' } },
      ],
    },
  ],
}

export const WhyUsBlock: Block = {
  slug: 'whyUs',
  interfaceName: 'WhyUsBlock',
  labels: { singular: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' }, plural: { en: 'Why HAXM.AI', ar: 'لماذا هاكزم' } },
  fields: [
    ...sectionHeader({ anchor: 'why-us' }),
    {
      name: 'points',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional, e.g. the founder photo.' },
    },
  ],
}

export const TrustBlock: Block = {
  slug: 'trust',
  interfaceName: 'TrustBlock',
  labels: { singular: { en: 'Data & trust', ar: 'البيانات والثقة' }, plural: { en: 'Data & trust', ar: 'البيانات والثقة' } },
  fields: [
    ...sectionHeader({ anchor: 'trust' }),
    {
      name: 'points',
      type: 'array',
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
}

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: { singular: { en: 'FAQ', ar: 'الأسئلة الشائعة' }, plural: { en: 'FAQ', ar: 'الأسئلة الشائعة' } },
  fields: [...sectionHeader({ anchor: 'faq' }), limitField],
}

export const CTABlock: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: { en: 'Final call to action', ar: 'الدعوة الختامية' }, plural: { en: 'Final call to action', ar: 'الدعوة الختامية' } },
  fields: [
    ...sectionHeader({ anchor: 'cta' }),
    button('primary', mainButton),
    {
      name: 'showWhatsApp',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Adds a WhatsApp button using the number in Site settings.' },
    },
    { name: 'whatsAppLabel', type: 'text', localized: true },
  ],
}

export const ContactBlock: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: { en: 'Contact form', ar: 'نموذج التواصل' }, plural: { en: 'Contact form', ar: 'نموذج التواصل' } },
  fields: [
    ...sectionHeader({ anchor: 'contact' }),
    {
      name: 'labels',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'company', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'email', type: 'text', localized: true, admin: { width: '33%' } },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'phone', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'service', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'message', type: 'text', localized: true, admin: { width: '33%' } },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'submit', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'success', type: 'text', localized: true, admin: { width: '33%' } },
            { name: 'error', type: 'text', localized: true, admin: { width: '33%' } },
          ],
        },
      ],
    },
  ],
}

export const homepageBlocks: Block[] = [
  HeroBlock,
  ProblemBlock,
  ServicesBlock,
  LiveDemoBlock,
  HowWeWorkBlock,
  SectorsBlock,
  UseCasesBlock,
  WhyUsBlock,
  TrustBlock,
  FAQBlock,
  CTABlock,
  ContactBlock,
]
