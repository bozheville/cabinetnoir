import type { BreakingTarget, Family } from './types';

// The candidate catalogue: every cipher the tool can suggest, in its
// fixed tie-break order. Roadmap ciphers (`inApp: false`) are still
// candidates — shown with a "not in the app yet" badge and no way to
// break them here.
//
// The breaking target decides what "Try breaking it" opens (task 17/18):
// - `cracker` — the cipher's Cryptanalysis tab;
// - `tool` — the decrypt tool;
// - `null` — nothing, not in the app.
export interface CatalogueEntry {
  id: string;
  family: Family;
  inApp: boolean;
  breakingTarget: BreakingTarget;
}

export const CATALOGUE: CatalogueEntry[] = [
  // Substitution (monoalphabetic).
  { id: 'caesar', family: 'substitution', inApp: true, breakingTarget: 'tool' },
  { id: 'rot13', family: 'substitution', inApp: true, breakingTarget: 'tool' },
  { id: 'atbash', family: 'substitution', inApp: true, breakingTarget: 'tool' },
  { id: 'affine', family: 'substitution', inApp: true, breakingTarget: 'cracker' },
  { id: 'keyword', family: 'substitution', inApp: true, breakingTarget: 'cracker' },
  { id: 'homophonic', family: 'substitution', inApp: false, breakingTarget: null },
  { id: 'polybius', family: 'substitution', inApp: true, breakingTarget: 'tool' },

  // Polyalphabetic.
  { id: 'vigenere', family: 'polyalphabetic', inApp: true, breakingTarget: 'cracker' },
  { id: 'beaufort', family: 'polyalphabetic', inApp: true, breakingTarget: 'cracker' },
  { id: 'autokey', family: 'polyalphabetic', inApp: true, breakingTarget: 'cracker' },
  { id: 'alberti', family: 'polyalphabetic', inApp: true, breakingTarget: 'cracker' },
  { id: 'enigma', family: 'polyalphabetic', inApp: true, breakingTarget: 'tool' },

  // Transposition.
  { id: 'railFence', family: 'transposition', inApp: true, breakingTarget: 'cracker' },
  { id: 'columnar', family: 'transposition', inApp: true, breakingTarget: 'cracker' },
  // Easter egg: recognised only by known-ciphertext match (task 08),
  // never by statistics. Shipped in M3: the match opens the tool with
  // the parchment loaded (decrypt mode).
  { id: 'saknussemm', family: 'transposition', inApp: true, breakingTarget: 'tool' },

  // Block (classical polygraphic).
  { id: 'playfair', family: 'block', inApp: true, breakingTarget: 'cracker' },
  { id: 'adfgvx', family: 'block', inApp: true, breakingTarget: 'cracker' },
  { id: 'nihilist', family: 'block', inApp: true, breakingTarget: 'cracker' },
  { id: 'bifid', family: 'block', inApp: true, breakingTarget: 'cracker' },
  // No cracker: the Cryptanalysis exemption (standard §10) — the tool
  // is as far as the app goes, matching the cipher's real history.
  { id: 'vic', family: 'block', inApp: true, breakingTarget: 'tool' },
];

// Fixed tie-break order: catalogue position.
export const CATALOGUE_ORDER: Record<string, number> = Object.fromEntries(
  CATALOGUE.map((entry, index) => [entry.id, index]),
);

export const catalogueEntry = (id: string): CatalogueEntry | undefined =>
  CATALOGUE.find((entry) => entry.id === id);

export const FAMILY_ORDER: Family[] = [
  'substitution',
  'polyalphabetic',
  'transposition',
  'block',
];
