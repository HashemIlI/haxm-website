import React from 'react'

import { NotFoundContent } from '@/components/site/NotFoundContent'
import { getUi } from '@/lib/payload'

export default async function NotFound() {
  // A not-found page is not told which language was asked for, so it shows both, with the dashboard's texts.
  const [ar, en] = await Promise.all([getUi('ar'), getUi('en')])
  return <NotFoundContent texts={{ ar, en }} />
}
