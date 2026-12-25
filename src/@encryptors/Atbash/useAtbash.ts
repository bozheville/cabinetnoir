import { useEffect, useState } from 'react';
import { atbashCrypt, AtbashVariant, isVariantSupported } from './atbash-crypt';

// The Hebrew pages open on the Hebrew alphabet; every other locale on Latin.
export const defaultAlphabetKey = (locale?: string): string =>
  locale === 'he' ? 'hebrew' : 'latin';

// Until the reader picks an alphabet, the first letter typed decides:
// Hebrew or Greek text gets its own alphabet, Latin text Latin. Pasting
// Latin ciphertext on the Hebrew pages (or a practice challenge) then
// still decrypts.
export const detectAlphabetKey = (input: string, fallback: string): string => {
  const letter = input.match(/[\u05D0-\u05EA\u0370-\u03FF\u1F00-\u1FFFA-Za-z]/)?.[0];
  if (!letter) return fallback;
  if (/[\u05D0-\u05EA]/.test(letter)) return 'hebrew';
  if (/[A-Za-z]/.test(letter)) return 'latin';
  return 'greek';
};

export const useAtbash = ({
  input,
  onProcessingEnd,
  isDecryptMode,
  locale,
}) => {
  const [chosenAlphabetKey, setAlphabetKey] = useState<string | null>(null);
  const alphabetKey = chosenAlphabetKey ?? detectAlphabetKey(input, defaultAlphabetKey(locale));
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
