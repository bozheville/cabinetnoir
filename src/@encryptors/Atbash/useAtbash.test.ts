import { describe, expect, it } from 'vitest';

import { defaultAlphabetKey, detectAlphabetKey } from './useAtbash';

describe('atbash alphabet default', () => {
  it('opens on Hebrew for the he locale only', () => {
    expect(defaultAlphabetKey('he')).toBe('hebrew');
    expect(defaultAlphabetKey('fr')).toBe('latin');
  });
});

describe('atbash alphabet detection', () => {
  it('keeps the alphabet while there is no letter', () => {
    expect(detectAlphabetKey('', 'hebrew')).toBe('hebrew');
    expect(detectAlphabetKey('123 !?', 'greek')).toBe('greek');
  });

  it('switches to the script of the first letter', () => {
    expect(detectAlphabetKey('123 IVEVIHVNV', 'hebrew')).toBe('latin');
    expect(detectAlphabetKey('ששך', 'latin')).toBe('hebrew');
    expect(detectAlphabetKey('ך', 'latin')).toBe('hebrew');
    expect(detectAlphabetKey('λόγος', 'latin')).toBe('greek');
    expect(detectAlphabetKey('привет', 'latin')).toBe('russian');
  });

  it('picks the Cyrillic or Latin alphabet the text needs', () => {
    expect(detectAlphabetKey('їжак', 'latin')).toBe('ukrainian');
    expect(detectAlphabetKey('кіт', 'latin', 'ua')).toBe('ukrainian');
    expect(detectAlphabetKey('Grüße', 'hebrew')).toBe('german');
  });

  it('keeps an alphabet that already covers the script', () => {
    expect(detectAlphabetKey('Hello', 'french')).toBe('french');
    expect(detectAlphabetKey('Hello', 'german')).toBe('german');
    expect(detectAlphabetKey('привет', 'ukrainian')).toBe('ukrainian');
  });
});
