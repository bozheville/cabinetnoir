import { describe, expect, it } from 'vitest';

import {
  ATBASH_VARIANTS,
  HEBREW_ALPHABET,
  atbashCrypt,
  atbashTargetAlphabet,
  normalizeHebrew,
} from './atbash-crypt';

describe('atbash', () => {
  it('mirrors the Latin alphabet', () => {
    expect(atbashCrypt({ input: 'REVERSEME', alphabetKey: 'latin' })).toBe('IVEVIHVNV');
  });

  it('reads the Jeremiah passages: Babel → Sheshach, Kasdim → Lev-kamai', () => {
    expect(atbashCrypt({ input: 'בבל', alphabetKey: 'hebrew' })).toBe('ששך');
    expect(atbashCrypt({ input: 'ששך', alphabetKey: 'hebrew' })).toBe('בבל');
    expect(atbashCrypt({ input: 'כשדים', alphabetKey: 'hebrew' })).toBe('לבקמי');
    expect(atbashCrypt({ input: 'לב קמי', alphabetKey: 'hebrew', keepSpaces: true })).toBe('כש דים');
  });

  it('spells its own name: א↔ת, ב↔ש', () => {
    expect(atbashCrypt({ input: 'אב', alphabetKey: 'hebrew', finalForms: false })).toBe('תש');
  });

  it('folds final forms and strips niqqud before mirroring', () => {
    expect(normalizeHebrew('בָּבֶל')).toBe('בבל');
    expect(normalizeHebrew('שלום')).toBe('שלומ');
    expect(atbashCrypt({ input: 'בָּבֶל', alphabetKey: 'hebrew' })).toBe('ששך');
  });

  it('writes final forms only at word end, and only when asked', () => {
    const plain = 'בבל בבל';
    expect(atbashCrypt({ input: plain, alphabetKey: 'hebrew', keepSpaces: true })).toBe('ששך ששך');
    expect(atbashCrypt({ input: plain, alphabetKey: 'hebrew', keepSpaces: true, finalForms: false })).toBe('ששכ ששכ');
  });

  it('mirrors Greek and folds final sigma', () => {
    expect(atbashCrypt({ input: 'ΑΩ', alphabetKey: 'greek' })).toBe('ΩΑ');
    expect(atbashCrypt({ input: 'λόγος', alphabetKey: 'greek' })).toBe(
      atbashCrypt({ input: 'ΛΟΓΟΣ', alphabetKey: 'greek' }),
    );
  });
});

describe('albam and atbah', () => {
  it('albam swaps the two halves', () => {
    expect(atbashTargetAlphabet('hebrew', 'albam')).toBe('למנסעפצקרשתאבגדהוזחטיכ');
    expect(atbashCrypt({ input: 'א', alphabetKey: 'hebrew', variant: 'albam' })).toBe('ל');
  });

  it('atbah pairs letters by numeric value', () => {
    const target = atbashTargetAlphabet('hebrew', 'atbah');
    const partner = (letter: string) => target[HEBREW_ALPHABET.indexOf(letter)];
    expect(partner('א')).toBe('ט');
    expect(partner('ה')).toBe('נ');
    expect(partner('י')).toBe('צ');
    expect(partner('ק')).toBe('ת');
    expect(partner('ר')).toBe('ש');
  });

  it('every variant is its own inverse', () => {
    const text = 'בראשית ברא אלהים';
    for (const variant of ATBASH_VARIANTS) {
      const once = atbashCrypt({ input: text, alphabetKey: 'hebrew', variant, keepSpaces: true });
      const twice = atbashCrypt({ input: once, alphabetKey: 'hebrew', variant, keepSpaces: true, finalForms: false });
      expect(twice).toBe(normalizeHebrew(text));
    }
  });

  it('every variant is a permutation of the alphabet', () => {
    for (const variant of ATBASH_VARIANTS) {
      const target = atbashTargetAlphabet('hebrew', variant);
      expect(target.split('').sort().join('')).toBe(HEBREW_ALPHABET.split('').sort().join(''));
    }
  });

  it('rejects albam and atbah outside Hebrew', () => {
    expect(() => atbashTargetAlphabet('latin', 'albam')).toThrow();
  });
});
