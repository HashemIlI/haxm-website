import type { Field } from 'payload'

import type { AdminText } from './adminLabels'

/**
 * The two texts search engines show for a page, with help on what to write. The site adds its name after
 * every title but the homepage's, which is shown as typed.
 */
export const searchTexts = ({ nameAdded = true }: { nameAdded?: boolean } = {}): Field[] => {
  const title: AdminText = nameAdded
    ? {
        en: 'The title people click in Google. Use the words they search for, in about 50 characters. The site name is added after it.',
        ar: 'العنوان الذي يضغط عليه الباحث في Google. اكتبه بالكلمات التي يبحث بها الناس، في حدود 50 حرفًا. ويُضاف اسم الموقع بعده تلقائيًا.',
      }
    : {
        en: 'The title people click in Google, shown as typed. Name the company and use the words people search for, in about 60 characters.',
        ar: 'العنوان الذي يضغط عليه الباحث في Google، ويظهر كما تكتبه. اذكر اسم الشركة والكلمات التي يبحث بها الناس، في حدود 60 حرفًا.',
      }
  return [
    { name: 'metaTitle', type: 'text', localized: true, admin: { description: title } },
    {
      name: 'metaDescription',
      type: 'textarea',
      localized: true,
      admin: {
        description: {
          en: 'The lines under the title in Google: what the page offers, in one or two sentences of 120 to 155 characters.',
          ar: 'السطران تحت العنوان في Google: ما الذي تقدّمه الصفحة، في جملة أو جملتين من 120 إلى 155 حرفًا.',
        },
      },
    },
  ]
}
