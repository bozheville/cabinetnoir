import React from 'react';
import { Select } from '@atoms';
import { useRouter } from 'next/router';

const LOCALES = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'ua', label: 'Українська' },
  { value: 'de', label: 'Deutsch' },
];

// Hebrew covers the Atbash pages only.
const HEBREW = { value: 'he', label: 'עברית' };

const LanguageSelector: React.FC = () => {
  const router = useRouter();
  const options = router.query.algorithm === 'atbash' ? [...LOCALES, HEBREW] : LOCALES;

  const handleChangeLocale = (event) => {
    router.push(router.asPath, undefined, {
      locale: event.target.value,
    });
  };

  return (
    <Select
      onChange={handleChangeLocale}
      defaultValue={router.locale}
      options={options}
      width="200px"
      aria-label="Language"
    />
  );
};

LanguageSelector.displayName = 'LanguageSelector';

export default LanguageSelector;
