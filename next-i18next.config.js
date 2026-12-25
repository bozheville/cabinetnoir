module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'ua', 'de', 'he'],
  },
  // Locale parity (scripts/locale_parity.py) guarantees every key exists in
  // every full locale, so fr/ua/de pages need no `en` fallback bundle
  // serialized into __NEXT_DATA__ (~120KB per page). Hebrew covers the
  // Atbash pages only and translates just the keys they show; the rest
  // falls back to English.
  fallbackLng: { he: ['en'] },
}
