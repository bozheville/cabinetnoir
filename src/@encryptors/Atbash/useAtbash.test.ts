import { describe, expect, it } from 'vitest';

import { defaultAlphabetKey, detectAlphabetKey } from './useAtbash';

describe('atbash alphabet default', () => {
  it('opens on Hebrew for the he locale only', () => {
    expect(defaultAlphabetKey('he')).toBe('hebrew');
    expect(defaultAlphabetKey('fr')).toBe('latin');
  });

  it('follows the script of the first letter', () => {
    expect(detectAlphabetKey('', 'hebrew')).toBe('hebrew');
    expect(detectAlphabetKey('123 IVEVIHVNV', 'hebrew')).toBe('latin');
    expect(detectAlphabetKey('ששך', 'latin')).toBe('hebrew');
    expect(detectAlphabetKey('λόγος', 'latin')).toBe('greek');
  });
});
