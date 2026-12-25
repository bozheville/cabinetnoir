import { useEffect, useState } from 'react';
import { atbashCrypt, AtbashVariant, isVariantSupported } from './atbash-crypt';

// The Hebrew pages open on the Hebrew alphabet; every other locale on Latin.
export const defaultAlphabetKey = (locale?: string): string =>
  locale === 'he' ? 'hebrew' : 'latin';

const LETTER = /[\u05D0-\u05EA\u05DA\u05DD\u05DF\u05E3\u05E5\u0370-\u03FF\u1F00-\u1FFF\u0400-\u04FFA-Za-z\u00C0-\u00FF]/;
const LATIN_KEYS = ['latin', 'german', 'french'];
const CYRILLIC_KEYS = ['russian', 'ukrainian'];

const scriptOf = (letter: string): 'hebrew' | 'greek' | 'cyrillic' | 'latin' => {
  if (/[\u05D0-\u05EA]/.test(letter)) return 'hebrew';
  if (/[\u0370-\u03FF\u1F00-\u1FFF]/.test(letter)) return 'greek';
  if (/[\u0400-\u04FF]/.test(letter)) return 'cyrillic';
  return 'latin';
};

const scriptOfKey = (key: string) =>
  LATIN_KEYS.includes(key) ? 'latin' : CYRILLIC_KEYS.includes(key) ? 'cyrillic' : key;

// The alphabet for a message, from the script of its first letter. The
// current alphabet stays when it already covers that script (German or
// French for Latin text, Russian or Ukrainian for Cyrillic).
export const detectAlphabetKey = (input: string, current: string, locale?: string): string => {
  const letter = input.match(LETTER)?.[0];
  if (!letter) return current;
  const script = scriptOf(letter);
  if (scriptOfKey(current) === script) return current;
  if (script === 'cyrillic') {
    return locale === 'ua' || /[ҐґЄєІіЇї]/.test(input) ? 'ukrainian' : 'russian';
  }
  if (script === 'latin') {
    return /[ÄäÖöÜüß]/.test(input) ? 'german' : 'latin';
  }
  return script;
};

export const useAtbash = ({
  input,
  onProcessingEnd,
  isDecryptMode,
  locale,
}) => {
  const [alphabetKey, setAlphabetKey] = useState(defaultAlphabetKey(locale));
  // The first letter typed (or pasted) into an empty box switches the
  // alphabet to that letter's script; a choice made after that sticks.
  // (React's "adjust state when a prop changes" pattern, during render.)
  const hasLetter = LETTER.test(input);
  const [hadLetter, setHadLetter] = useState(false);
  if (hasLetter !== hadLetter) {
    setHadLetter(hasLetter);
    if (hasLetter) {
      const detected = detectAlphabetKey(input, alphabetKey, locale);
      if (detected !== alphabetKey) setAlphabetKey(detected);
    }
  }
  const [variant, setVariant] = useState<AtbashVariant>('atbash');
  const [keepSpaces, setKeepSpaces] = useState(false);
  const [keepCase, setKeepCase] = useState(false);
  const [finalForms, setFinalForms] = useState(true);

  useEffect(() => {
    // Decrypting keeps the layout as typed, like the other substitutions.
    const output = atbashCrypt({
      input,
      alphabetKey,
      variant: isVariantSupported(alphabetKey, variant) ? variant : 'atbash',
      keepSpaces: isDecryptMode || keepSpaces,
      keepCase: isDecryptMode || keepCase,
      finalForms,
    });
    onProcessingEnd({ output });
  }, [input, isDecryptMode, alphabetKey, variant, keepSpaces, keepCase, finalForms]);

  const handleAphabetKeyChange = (event) => {
    const key = event.target.value;
    setAlphabetKey(key);
    if (!isVariantSupported(key, variant)) {
      setVariant('atbash');
    }
  };

  return {
    alphabetKey,
    variant,
    keepSpaces,
    keepCase,
    finalForms,
    handleAphabetKeyChange,
    handleVariantChange: (event) => setVariant(event.target.value as AtbashVariant),
    handleKeepSpacesChange: (event) => setKeepSpaces(event.target.checked),
    handleKeepCaseChange: (event) => setKeepCase(event.target.checked),
    handleFinalFormsChange: (event) => setFinalForms(event.target.checked),
  };
};
