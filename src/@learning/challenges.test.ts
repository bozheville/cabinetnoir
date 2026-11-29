import { describe, expect, it } from 'vitest';

import { getChallenge } from './challenges';
import { ALPHABET_FIT_THRESHOLD, alphabetFit } from '@encryptors/shared/analysis';
import { STANDARD_ALPHABET } from '@encryptors/shared/analysis/frequency';
import { VIGENERE_TRANSFORM } from '@encryptors/shared/analysis/sliceTransform';
import { keywordAlphabet } from '@encryptors/Keyword/keyword-crypt';
import { vigenereDecrypt } from '@encryptors/Vigenere/vigenere-encryption';

describe('vigenere-mixed-demo', () => {
  const challenge = getChallenge('vigenere-mixed-demo')!;

  it('decrypts with key CAT over the KRYPTOS alphabet', () => {
    expect(vigenereDecrypt(challenge.ciphertext, 'CAT', keywordAlphabet('KRYPTOS'))).toBe(challenge.answer);
  });

  it('is flagged as mixed by the alphabet check', () => {
    const fit = alphabetFit(challenge.ciphertext, 3, STANDARD_ALPHABET, VIGENERE_TRANSFORM.mapIndex);
    expect(fit!).toBeGreaterThan(ALPHABET_FIT_THRESHOLD);
  });
});

describe('bifid challenges', () => {
  it('each decrypts with its own key and period', async () => {
    const { bifidDecrypt, cleanBifidText } = await import('@encryptors/Bifid/bifid-crypt');
    const cases: [string, string, number][] = [
      ['bifid-demo', 'DELASTELLE', 10],
      ['bifid-easy-1', 'PEMBERLEY', 6],
      ['bifid-medium-1', 'WHALING', 8],
      ['bifid-hard-1', 'ELSINORE', 7],
    ];
    for (const [id, key, period] of cases) {
      const challenge = getChallenge(id)!;
      expect(cleanBifidText(challenge.answer).length).toBeGreaterThanOrEqual(200);
      expect(bifidDecrypt({ input: challenge.ciphertext, key, period }))
        .toBe(cleanBifidText(challenge.answer));
    }
  });
});
