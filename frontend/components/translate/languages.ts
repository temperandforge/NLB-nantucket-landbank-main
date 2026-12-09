/**
 * Languages offered by the page translator, as Google Translate codes with each language's own
 * name, so a visitor can find theirs without reading English. The first entry is the site's own
 * language and means "no translation".
 *
 * Every code here is one Google Website Translator supports. The old site offered 40+; the exact
 * list it used is not recorded, so this is a broad starting set (see the spec's deferred section).
 * Keep entries sorted by English name after the first, which is how the picker reads.
 */
export const SOURCE_LANGUAGE = 'en'

export type Language = {code: string; name: string}

export const LANGUAGES: readonly Language[] = [
  {code: 'en', name: 'English'},
  {code: 'af', name: 'Afrikaans'},
  {code: 'sq', name: 'Shqip'},
  {code: 'am', name: 'አማርኛ'},
  {code: 'ar', name: 'العربية'},
  {code: 'hy', name: 'Հայերեն'},
  {code: 'bn', name: 'বাংলা'},
  {code: 'bg', name: 'Български'},
  {code: 'ca', name: 'Català'},
  {code: 'zh-CN', name: '简体中文'},
  {code: 'zh-TW', name: '繁體中文'},
  {code: 'hr', name: 'Hrvatski'},
  {code: 'cs', name: 'Čeština'},
  {code: 'da', name: 'Dansk'},
  {code: 'nl', name: 'Nederlands'},
  {code: 'et', name: 'Eesti'},
  {code: 'fi', name: 'Suomi'},
  {code: 'fr', name: 'Français'},
  {code: 'de', name: 'Deutsch'},
  {code: 'el', name: 'Ελληνικά'},
  {code: 'gu', name: 'ગુજરાતી'},
  {code: 'ht', name: 'Kreyòl ayisyen'},
  {code: 'he', name: 'עברית'},
  {code: 'hi', name: 'हिन्दी'},
  {code: 'hu', name: 'Magyar'},
  {code: 'is', name: 'Íslenska'},
  {code: 'id', name: 'Bahasa Indonesia'},
  {code: 'ga', name: 'Gaeilge'},
  {code: 'it', name: 'Italiano'},
  {code: 'ja', name: '日本語'},
  {code: 'ko', name: '한국어'},
  {code: 'lv', name: 'Latviešu'},
  {code: 'lt', name: 'Lietuvių'},
  {code: 'ms', name: 'Bahasa Melayu'},
  {code: 'mr', name: 'मराठी'},
  {code: 'ne', name: 'नेपाली'},
  {code: 'no', name: 'Norsk'},
  {code: 'fa', name: 'فارسی'},
  {code: 'pl', name: 'Polski'},
  {code: 'pt', name: 'Português'},
  {code: 'pa', name: 'ਪੰਜਾਬੀ'},
  {code: 'ro', name: 'Română'},
  {code: 'ru', name: 'Русский'},
  {code: 'sr', name: 'Српски'},
  {code: 'sk', name: 'Slovenčina'},
  {code: 'sl', name: 'Slovenščina'},
  {code: 'so', name: 'Soomaali'},
  {code: 'es', name: 'Español'},
  {code: 'sw', name: 'Kiswahili'},
  {code: 'sv', name: 'Svenska'},
  {code: 'tl', name: 'Filipino'},
  {code: 'ta', name: 'தமிழ்'},
  {code: 'te', name: 'తెలుగు'},
  {code: 'th', name: 'ไทย'},
  {code: 'tr', name: 'Türkçe'},
  {code: 'uk', name: 'Українська'},
  {code: 'ur', name: 'اردو'},
  {code: 'vi', name: 'Tiếng Việt'},
  {code: 'cy', name: 'Cymraeg'},
  {code: 'yi', name: 'ייִדיש'},
]
