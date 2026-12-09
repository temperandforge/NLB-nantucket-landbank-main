'use client'

import {useEffect, useId, useSyncExternalStore} from 'react'

import {LANGUAGES, SOURCE_LANGUAGE} from './languages'
import {languageCookies, readLanguage} from './translateCookie'

type TranslateElementConstructor = new (
  options: {pageLanguage: string; includedLanguages: string; autoDisplay: boolean},
  elementId: string,
) => unknown
declare global {
  interface Window {
    google?: {translate?: {TranslateElement?: TranslateElementConstructor}}
    nlbTranslateInit?: () => void
  }
}

/** The cookie changes only via a reload, so there is nothing to subscribe to. */
const subscribeNothing = () => () => {}

const ELEMENT_ID = 'google_translate_element'

/** Starts Google's translator once. It reads the `googtrans` cookie and translates the page. */
function loadTranslator() {
  if (document.querySelector('script[data-translator]')) return
  window.nlbTranslateInit = () => {
    const TranslateElement = window.google?.translate?.TranslateElement
    if (!TranslateElement) return
    new TranslateElement(
      {
        pageLanguage: SOURCE_LANGUAGE,
        includedLanguages: LANGUAGES.map((language) => language.code).join(','),
        autoDisplay: false,
      },
      ELEMENT_ID,
    )
  }
  const script = document.createElement('script')
  script.src = 'https://translate.google.com/translate_a/element.js?cb=nlbTranslateInit'
  script.async = true
  script.dataset.translator = ''
  // Blocked by an extension or the network: the page simply stays in English.
  script.onerror = () => script.remove()
  document.head.appendChild(script)
}

/**
 * Page translation, as on the old site: a language list, backed by Google Website Translator.
 *
 * Google's script (about 100 KB and an iframe) loads only for a visitor who has chosen a language,
 * and only once the browser is idle, so an English visitor pays nothing and first paint is never
 * delayed. Choosing a language sets Google's cookie and reloads, so the translation is applied
 * once after hydration. The visitor's choice then persists across pages and visits.
 *
 * Machine translation is not indexed by search engines and an editor cannot correct it; it is the
 * parity option, not localized content.
 */
export default function LanguagePicker({className}: {className?: string}) {
  const id = useId()
  // The cookie is only readable in the browser: the server snapshot is English, so the server and
  // the first client render agree, and React then swaps in the real value without a mismatch.
  const language = useSyncExternalStore(subscribeNothing, () => readLanguage(document.cookie), () => SOURCE_LANGUAGE)

  useEffect(() => {
    if (language === SOURCE_LANGUAGE) return
    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(loadTranslator, {timeout: 3000})
      return () => window.cancelIdleCallback(handle)
    }
    const timer = globalThis.setTimeout(loadTranslator, 1500)
    return () => globalThis.clearTimeout(timer)
  }, [language])

  const choose = (code: string) => {
    for (const cookie of languageCookies(code, window.location.hostname)) document.cookie = cookie
    window.location.reload()
  }

  return (
    // translate="no": the control must keep each language's own name, whatever the page is set to.
    <div translate="no" className={`notranslate ${className ?? ''}`}>
      <label htmlFor={id} className="sr-only">
        Translate this page
      </label>
      <select
        id={id}
        value={language}
        onChange={(event) => choose(event.target.value)}
        className="max-w-full cursor-pointer rounded-none border border-current/40 bg-transparent px-3 py-2 font-secondary text-body-base text-current"
      >
        {LANGUAGES.map((option) => (
          <option key={option.code} value={option.code} className="text-black">
            {option.name}
          </option>
        ))}
      </select>
      {/* Google mounts its own (hidden) control here. */}
      <div id={ELEMENT_ID} hidden aria-hidden="true" />
    </div>
  )
}
