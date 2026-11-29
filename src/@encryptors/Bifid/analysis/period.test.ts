import { describe, expect, it } from 'vitest';

import { bifidEncrypt } from '../bifid-crypt';
import { pairOffsets, rankPeriods } from './period';

const PLAINTEXT =
  'ITWASTHEBESTOFTIMESITWASTHEWORSTOFTIMESITWASTHEAGEOFWISDOMITWASTHEAGE'
  + 'OFFOOLISHNESSITWASTHEEPOCHOFBELIEFITWASTHEEPOCHOFINCREDULITYITWASTHE'
  + 'SEASONOFLIGHTITWASTHESEASONOFDARKNESSITWASTHESPRINGOFHOPEITWASTHEWINTER'
  + 'OFDESPAIRWEHADEVERYTHINGBEFOREUSWEHADNOTHINGBEFOREUS';

describe('pairOffsets', () => {
  it('uses half the period for even periods, both neighbours for odd', () => {
    expect(pairOffsets(10)).toEqual([5]);
    expect(pairOffsets(7)).toEqual([3, 4]);
  });
});

describe('rankPeriods', () => {
  it('ranks the true even period first', () => {
    for (const period of [4, 6, 8, 10, 12]) {
      const cipher = bifidEncrypt({ input: PLAINTEXT, key: 'DELASTELLE', period });
      expect(rankPeriods(cipher)[0].period).toBe(period);
    }
  });

  it('keeps the true odd period in the top three', () => {
    for (const period of [5, 7, 9]) {
      const cipher = bifidEncrypt({ input: PLAINTEXT, key: 'DELASTELLE', period });
      const top = rankPeriods(cipher).slice(0, 3).map((candidate) => candidate.period);
      expect(top).toContain(period);
    }
  });

  it('is deterministic and empty for tiny inputs', () => {
    const cipher = bifidEncrypt({ input: PLAINTEXT, key: 'KEY', period: 6 });
    expect(rankPeriods(cipher)).toEqual(rankPeriods(cipher));
    expect(rankPeriods('ABC')).toEqual([]);
  });
});
