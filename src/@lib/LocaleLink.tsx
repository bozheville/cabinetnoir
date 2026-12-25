import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

import { DEFAULT_LOCALE, localesFor } from './sitemap-data';

type LinkProps = React.ComponentProps<typeof Link>;

// next/link that leaves a partial locale (Hebrew covers the Atbash pages
// only) for pages that locale does not serve, so client navigation and
// prefetch go straight to the English page instead of a 404 + redirect.
const LocaleLink = React.forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => {
  const { locale: currentLocale } = useRouter();
  const { href, locale } = props;
  if (locale === undefined && currentLocale && typeof href === 'string' && href.startsWith('/')) {
    const path = href.split(/[?#]/)[0] || '/';
    if (!localesFor(path).includes(currentLocale)) {
      return <Link {...props} ref={ref} locale={DEFAULT_LOCALE} />;
    }
  }
  return <Link {...props} ref={ref} />;
});

LocaleLink.displayName = 'LocaleLink';

export default LocaleLink;
