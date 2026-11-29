import { describe, expect, it } from 'vitest';

import { identify } from './identify';
import { nihilistEncrypt } from '@encryptors/Nihilist/nihilist-crypt';
import { vicEncrypt } from '@encryptors/Vic/vic-crypt';
import { bifidEncrypt } from '@encryptors/Bifid/bifid-crypt';

const longEnglish =
  'THEQUICKBROWNFOXJUMPSOVERTHELAZYDOGANDTHENHERANINTOTHEWOODSWHERETHEHENSROOSTALLDAYLONGUNTILTHEFARMERCAMEHOMEPASTTHEOLDMILLANDDOWNTHELANE'.repeat(2);

const shiftText = (text: string, shift: number): string =>
  text.toUpperCase().replace(/[A-Z]/g, (letter) =>
    String.fromCharCode(((letter.charCodeAt(0) - 65 + shift) % 26) + 65));

const vigenereText = (text: string, key: string): string =>
  text.toUpperCase().replace(/[A-Z]/g, (letter, index) => {
    const keyShift = key.charCodeAt(index % key.length) - 65;
    return String.fromCharCode(((letter.charCodeAt(0) - 65 + keyShift) % 26) + 65);
  });

const findCandidate = (result: ReturnType<typeof identify>, id: string) => {
  for (const family of result.families) {
    const candidate = family.ciphers.find((cipher) => cipher.id === id);
    if (candidate) {
      return { family, candidate };
    }
  }
  return null;
};

describe('identify()', () => {
  it('refuses too-short input', () => {
    const result = identify('SHORT TEXT');
    expect(result.tier).toBe('tooShort');
    expect(result.families).toEqual([]);
  });

  it('ranks Caesar first on a shifted text, with its shift', () => {
    const result = identify(shiftText(longEnglish, 7));
    const found = findCandidate(result, 'caesar');
    expect(found?.candidate.confidence).toBe('veryLikely');
    expect(found?.candidate.params).toMatchObject({ shift: 7 });
    expect(result.families[0].family).toBe('substitution');
  });

  it('ranks Vigenere first on a periodic text, with its period', () => {
    const result = identify(vigenereText(longEnglish, 'LEMON'));
    const found = findCandidate(result, 'vigenere');
    expect(found?.candidate.confidence).toBe('veryLikely');
    expect(found?.candidate.params).toMatchObject({ period: 5 });
    expect(result.families[0].family).toBe('polyalphabetic');
  });

  it('identifies a real Nihilist ciphertext as very likely, spaced or dense', () => {
    const input = 'ATTACKATDAWN'.repeat(4);
    for (const ciphertext of [
      nihilistEncrypt({ input, key: 'RUSSIA', spaced: true }),
      nihilistEncrypt({ input, key: 'RUSSIA', spaced: false }),
    ]) {
      const found = findCandidate(identify(ciphertext), 'nihilist');
      expect(found?.candidate.confidence).toBe('veryLikely');
    }
  });

  it('identifies Bifid as very likely, with its period, odd length or not', () => {
    for (const [length, period] of [[260, 10], [251, 7]]) {
      const ciphertext = bifidEncrypt({
        input: longEnglish.slice(0, length),
        key: 'DELASTELLE',
        period,
      });
      const result = identify(ciphertext);
      const found = findCandidate(result, 'bifid');
      expect(result.families[0].family).toBe('block');
      expect(found?.candidate.confidence).toBe('veryLikely');
      expect(found?.candidate.params).toMatchObject({ period });
    }
  });

  it('does not suggest Bifid for a shifted text', () => {
    const found = findCandidate(identify(shiftText(longEnglish, 7)), 'bifid');
    expect(found?.candidate.confidence).not.toBe('veryLikely');
    expect(found?.candidate.confidence).not.toBe('possible');
  });

  it('identifies a real VIC ciphertext as very likely — and not as Nihilist', () => {
    const ciphertext = vicEncrypt(
      'THE AGENT REPORTS AT DAWN BY WAY OF THE OLD MILL ROAD BY THE RIVER BEND',
      {
        phrase: 'Twas the night before Christmas',
        date: '13/9/1959',
        personalNumber: 6,
        keygroup: '72401',
      },
    );
    const result = identify(ciphertext);
    const vic = findCandidate(result, 'vic');
    expect(vic?.candidate.confidence).toBe('veryLikely');
    const nihilist = findCandidate(result, 'nihilist');
    expect(nihilist?.candidate.confidence).not.toBe('veryLikely');
  });

  it('keeps plain English away from substitution', () => {
    const result = identify(longEnglish);
    const caesar = findCandidate(result, 'caesar');
    expect(caesar?.candidate.confidence).toBe('ruledOut');
  });

  it('matches the Saknussemm parchment above everything else', () => {
    const result = identify('In Sneffels Yoculis craterem kem delibat umbra Scartaris Julii intra calendas descende, audas viator, et terrestre centrum attinges. Kod feci. Arne Saknussemm');
    const found = findCandidate(result, 'saknussemm');
    expect(found?.candidate.confidence).toBe('veryLikely');
    // In the app since M3: the match hands the parchment to the tool.
    expect(found?.candidate.inApp).toBe(true);
  });

  it('never shows Saknussemm without a fingerprint match', () => {
    const result = identify(longEnglish);
    expect(findCandidate(result, 'saknussemm')).toBeNull();
  });

  it('carries the profile for the metrics panel', () => {
    const result = identify(longEnglish);
    expect(result.profile?.letterCount).toBeGreaterThan(200);
    expect(result.profile?.ic).toBeGreaterThan(0.05);
  });

  it('is deterministic', () => {
    expect(identify(shiftText(longEnglish, 3))).toEqual(identify(shiftText(longEnglish, 3)));
  });

  it('returns every family, best first', () => {
    const result = identify(shiftText(longEnglish, 3));
    expect(result.families.map((family) => family.family)).toEqual([
      'substitution',
      'polyalphabetic',
      'transposition',
      'block',
    ]);
  });
});
