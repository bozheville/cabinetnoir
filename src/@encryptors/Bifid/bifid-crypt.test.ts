import { describe, expect, it } from 'vitest';

import {
  bifidDecrypt,
  bifidEncrypt,
  blocksOf,
  blockRows,
  trifidCube,
} from './bifid-crypt';

const WIKI_SQUARE = 'BGWKZQPNDSIOAXEFCLUMTHYVR';

describe('bifid', () => {
  it('matches the Wikipedia example (one block)', () => {
    expect(bifidEncrypt({ input: 'FLEE AT ONCE', square: WIKI_SQUARE })).toBe('UAEOLWRINS');
    expect(bifidDecrypt({ input: 'UAEOLWRINS', square: WIKI_SQUARE })).toBe('FLEEATONCE');
  });

  it('writes the coordinate rows of a block', () => {
    expect(blockRows('FLEE', WIKI_SQUARE, 'bifid')).toEqual([
      [4, 4, 3, 3],
      [1, 3, 5, 5],
    ]);
  });

  it('round-trips with a period and a short last block', () => {
    const input = 'DEFENDTHEEASTWALLOFTHECASTLE';
    for (const period of [0, 1, 2, 5, 7, 10, 100]) {
      const cipher = bifidEncrypt({ input, key: 'KEYWORD', period });
      expect(cipher).toHaveLength(input.length);
      expect(bifidDecrypt({ input: cipher, key: 'KEYWORD', period })).toBe(input);
    }
  });

  it('period 1 is a plain identity on the square', () => {
    expect(bifidEncrypt({ input: 'HELLO', key: 'KEY', period: 1 })).toBe('HELLO');
  });

  it('folds J into I and drops non-letters', () => {
    expect(bifidEncrypt({ input: 'jam 42!', key: '' }))
      .toBe(bifidEncrypt({ input: 'IAM', key: '' }));
  });

  it('splits into blocks', () => {
    expect(blocksOf('ABCDEFG', 3)).toEqual(['ABC', 'DEF', 'G']);
    expect(blocksOf('ABCDEFG', 0)).toEqual(['ABCDEFG']);
    expect(blocksOf('', 3)).toEqual([]);
  });
});

describe('trifid', () => {
  it('builds the Wikipedia cube', () => {
    expect(trifidCube('FELIX MARIE DELASTELLE')).toBe('FELIXMARDSTBCGHJKNOPQUVWYZ+');
  });

  it('matches the Wikipedia example (group size 5)', () => {
    const cipher = bifidEncrypt({
      input: 'aide-toi, le ciel t\'aidera',
      key: 'FELIX MARIE DELASTELLE',
      period: 5,
      mode: 'trifid',
    });
    expect(cipher).toBe('FMJFVOISSUFTFPUFEQQC');
    expect(bifidDecrypt({
      input: cipher, key: 'FELIX MARIE DELASTELLE', period: 5, mode: 'trifid',
    })).toBe('AIDETOILECIELTAIDERA');
  });

  it('keeps J and + in trifid', () => {
    const cipher = bifidEncrypt({ input: 'JUMP+', key: 'CUBE', mode: 'trifid' });
    expect(bifidDecrypt({ input: cipher, key: 'CUBE', mode: 'trifid' })).toBe('JUMP+');
  });
});
