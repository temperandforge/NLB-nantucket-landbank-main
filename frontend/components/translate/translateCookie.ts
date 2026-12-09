import {LANGUAGES, SOURCE_LANGUAGE} from './languages'

/**
 * Google's translator reads the chosen language from a `googtrans` cookie shaped `/<from>/<to>`.
 * We write it ourselves and reload, rather than driving Google's own hidden control: the page is
 * then translated once, after hydration, instead of being rewritten under React mid-session.
 */
export const TRANSLATE_COOKIE = 'googtrans'

const KNOWN = new Set(LANGUAGES.map((language) => language.code))

/** The language in a cookie string, or the source language when none is set or it is not one we offer. */
export function readLanguage(cookie: string): string {
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${TRANSLATE_COOKIE}=([^;]*)`))
  const target = match ? decodeURIComponent(match[1]).split('/')[2] : undefined
  return target && KNOWN.has(target) ? target : SOURCE_LANGUAGE
}

/**
 * The cookie writes that select `code`. Choosing the source language clears the cookie. Google sets
 * its own copy on the bare host and on the parent domain, so clearing has to cover each of them or
 * the page translates again on the next load.
 */
export function languageCookies(code: string, hostname: string): string[] {
  const domains = new Set<string | null>([null, hostname])
  const parts = hostname.split('.')
  if (parts.length > 2) domains.add(`.${parts.slice(-2).join('.')}`)
  if (parts.length > 1) domains.add(`.${hostname}`)

  const clear = code === SOURCE_LANGUAGE
  const value = clear ? '' : encodeURIComponent(`/${SOURCE_LANGUAGE}/${code}`)
  const attributes = clear ? 'max-age=0' : 'max-age=31536000'
  return [...domains].map(
    (domain) => `${TRANSLATE_COOKIE}=${value}; path=/; ${attributes}; SameSite=Lax${domain ? `; domain=${domain}` : ''}`,
  )
}
