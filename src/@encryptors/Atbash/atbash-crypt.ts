import { getAlphabet } from '../constants';
import { monoalphabeticEncrypt } from '../Monoalphabetic/monoalphabetic-crypt';
import { reverse } from '../utils';

// Atbash and its two Hebrew siblings. All three are reciprocal: every
// letter swaps with a partner, so the same operation encrypts and decrypts.
// - atbash: mirror the alphabet (א↔ת, ב↔ש, …; A↔Z, B↔Y, …)
// - albam: swap the two halves (א↔ל, ב↔מ, …)
// - atbah: pairs whose numeric values sum to 10, 100 or 500 (א↔ט, י↔צ,
//   ק↔ת, …); the two letters left over, ה and נ, pair with each other
export type AtbashVariant = 'atbash' | 'albam' | 'atbah';

export const ATBASH_VARIANTS: AtbashVariant[] = ['atbash', 'albam', 'atbah'];

// Variants other than the mirror are defined for Hebrew only.
export const HEBREW_ONLY_VARIANTS: AtbashVariant[] = ['albam', 'atbah'];

export const HEBREW_ALPHABET = 'אבגדהוזחטיכלמנסעפצקרשת';

const ATBAH_PAIRS = ['אט', 'בח', 'גז', 'דו', 'הנ', 'יצ', 'כפ', 'לע', 'מס', 'קת', 'רש'];

const FINAL_TO_BASE: Record<string, string> = {
  'ך': 'כ',
  'ם': 'מ',
  'ן': 'נ',
  'ף': 'פ',
  'ץ': 'צ',
};

const BASE_TO_FINAL: Record<string, string> = Object.fromEntries(
  Object.entries(FINAL_TO_BASE).map(([final, base]) => [base, final]),
);

// Niqqud (vowel points), cantillation marks and other Hebrew points.
const HEBREW_MARKS = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;
const GREEK_MARKS = /[\u0300-\u036F]/g;

export const normalizeHebrew = (input: string): string =>
  input
    .normalize('NFD')
    .replace(HEBREW_MARKS, '')
    .replace(/[ךםןףץ]/g, (letter) => FINAL_TO_BASE[letter]);

export const normalizeGreek = (input: string): string =>
  input
    .normalize('NFD')
    .replace(GREEK_MARKS, '')
    .replace(/ς/g, 'σ')
    .normalize('NFC');

// Word-final כ מ נ פ צ take their final shape (ך ם ן ף ץ), as in print.
export const applyHebrewFinalForms = (input: string): string =>
  input.replace(
    /(?<=[\u05D0-\u05EA])[כמנפצ](?![\u05D0-\u05EA])/g,
    (letter) => BASE_TO_FINAL[letter],
  );

// Greek word-final σ is written ς.
const applyGreekFinalSigma = (input: string): string =>
  input.replace(/(?<=[\u0370-\u03FF])σ(?![\u0370-\u03FF])/g, 'ς');

const albamAlphabet = (alphabet: string): string => {
  const half = alphabet.length / 2;
  return `${alphabet.slice(half)}${alphabet.slice(0, half)}`;
};

const atbahAlphabet = (alphabet: string): string => {
  const partner: Record<string, string> = {};
  for (const [a, b] of ATBAH_PAIRS) {
    partner[a] = b;
    partner[b] = a;
  }
  return alphabet.split('').map((letter) => partner[letter]).join('');
};

export const isVariantSupported = (alphabetKey: string, variant: AtbashVariant): boolean =>
  variant === 'atbash' || alphabetKey === 'hebrew';

export const atbashTargetAlphabet = (alphabetKey: string, variant: AtbashVariant = 'atbash'): string => {
  const alphabet = getAlphabet({ key: alphabetKey }).value;
  if (!isVariantSupported(alphabetKey, variant)) {
    throw new Error(`${variant} is defined for the Hebrew alphabet only`);
  }
  switch (variant) {
    case 'albam':
      return albamAlphabet(alphabet);
    case 'atbah':
      return atbahAlphabet(alphabet);
    default:
      return reverse(alphabet);
  }
};

interface AtbashProps {
  input: string;
  alphabetKey: string;
  variant?: AtbashVariant;
  keepSpaces?: boolean;
  keepCase?: boolean;
  // Hebrew / Greek: write word-final letters in their final shape.
  finalForms?: boolean;
}

export const atbashCrypt = ({
  input,
  alphabetKey,
  variant = 'atbash',
  keepSpaces = false,
  keepCase = false,
  finalForms = true,
}: AtbashProps): string => {
  if (!input) {
    return '';
  }

  const alphabet = getAlphabet({ key: alphabetKey }).value;
  const targetAlphabet = atbashTargetAlphabet(alphabetKey, variant);
  const normalized = alphabetKey === 'hebrew'
    ? normalizeHebrew(input)
    : alphabetKey === 'greek'
      ? normalizeGreek(input)
      : input;

  const output = monoalphabeticEncrypt({
    input: normalized,
    alphabet,
    targetAlphabet,
    keepSpaces,
    keepCase,
  });

  if (!finalForms) {
    return output;
  }
  if (alphabetKey === 'hebrew') {
    return applyHebrewFinalForms(output);
  }
  if (alphabetKey === 'greek' && keepCase) {
    return applyGreekFinalSigma(output);
  }
  return output;
};
