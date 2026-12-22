/** Western digits in place of Arabic ones, which an Arabic keyboard may type: the site uses Western digits in both languages. */
const westernDigits = (value: string) => value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 0xf))

/**
 * A number typed in the dashboard, as a phone dials it from anywhere: 05XXXXXXXX, 9665XXXXXXXX and
 * 009665XXXXXXXX all give +9665XXXXXXXX. Numbers that only work inside the country (9200…, 800…) stay as they are.
 */
export const dialNumber = (typed: string) => {
  const value = westernDigits(typed).trim()
  const digits = value.replace(/\D/g, '')
  if (value.startsWith('+') || digits.startsWith('00')) {
    // +966 05… is a common slip: the 0 is only for calls inside the country.
    return `+${digits.replace(/^00/, '')}`.replace(/^\+9660(?=\d{9}$)/, '+966')
  }
  // A Saudi number as it is dialled inside the country: 05… for mobiles, 011… or 012… for landlines.
  if (/^0[1-9]\d{8}$/.test(digits)) return `+966${digits.slice(1)}`
  if (/^966[1-9]\d{8}$/.test(digits)) return `+${digits}`
  return digits
}

/** Whether what was typed is a number that can be called: with its country code, or a Saudi one without it. */
export const isPhoneNumber = (typed: string) =>
  /^[\d\s()+.-]+$/.test(westernDigits(typed)) && /^\+?[1-9]\d{7,14}$/.test(dialNumber(typed))

/** How the site writes the number: as it was typed, or +966 5X XXX XXXX when it was typed without spaces. */
export const phoneText = (typed: string) => {
  const value = westernDigits(typed).trim()
  if (/[^\d+]/.test(value)) return value
  return dialNumber(value).replace(/^(\+966)(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4')
}

export const telHref = (typed?: string | null) => (typed?.trim() ? `tel:${dialNumber(typed)}` : null)
