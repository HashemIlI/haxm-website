import { Readex_Pro, Reem_Kufi } from 'next/font/google'

/** Brand fonts: Readex Pro for body text (Arabic and English), Reem Kufi for Arabic headings. */
export const readex = Readex_Pro({ subsets: ['arabic', 'latin'], variable: '--font-body', display: 'swap' })
export const kufi = Reem_Kufi({ subsets: ['arabic', 'latin'], variable: '--font-kufi', display: 'swap' })

export const fontVariables = `${readex.variable} ${kufi.variable}`
