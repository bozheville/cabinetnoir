import { describe, expect, it } from 'vitest';

import { bifidEncrypt } from '../bifid-crypt';
import {
  autoImprove,
  decryptWith,
  improveOnce,
  keyToSquare,
  randomSquare,
  scoreSquare,
  seededRandom,
} from './hillclimb';

const PLAINTEXT =
  'ITWASTHEBESTOFTIMESITWASTHEWORSTOFTIMESITWASTHEAGEOFWISDOMITWASTHEAGE'
  + 'OFFOOLISHNESSITWASTHEEPOCHOFBELIEFITWASTHEEPOCHOFINCREDULITYITWASTHE'
  + 'SEASONOFLIGHTITWASTHESEASONOFDARKNESSITWASTHESPRINGOFHOPEITWASTHEWINTER'
  + 'OFDESPAIRWEHADEVERYTHINGBEFOREUSWEHADNOTHINGBEFOREUS';

describe('bifid square search', () => {
  it('the true square scores high, a random one low', () => {
    const cipher = bifidEncrypt({ input: PLAINTEXT, key: 'DELASTELLE', period: 10 });
    expect(scoreSquare(keyToSquare('DELASTELLE'), cipher, 10)).toBeGreaterThan(80);
    expect(scoreSquare(randomSquare(seededRandom(3)), cipher, 10)).toBeLessThan(40);
  });

  it('improveOnce leaves the true square alone', () => {
    const cipher = bifidEncrypt({ input: PLAINTEXT, key: 'DELASTELLE', period: 10 });
    expect(improveOnce(keyToSquare('DELASTELLE'), cipher, 10).improved).toBe(false);
  });

  it('climbs to readable text from a random square', () => {
    const plaintext = PLAINTEXT.slice(0, 200);
    const cipher = bifidEncrypt({ input: plaintext, key: 'DELASTELLE', period: 7 });
    let square = randomSquare(seededRandom(31));
    let found = '';
    for (let click = 0; click < 6 && !found; click += 1) {
      square = autoImprove(square, cipher, 7, { seed: 100 + click }).square;
      const plain = decryptWith(square, cipher, 7);
      if (plain === plaintext) found = plain;
    }
    expect(found).toBe(plaintext);
  }, 60000);
});
