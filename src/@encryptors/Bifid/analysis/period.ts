// Bifid period detection.
//
// Inside one Bifid block of even length p, ciphertext letter j is built
// from the rows of plaintext letters 2j and 2j+1, and letter j + p/2 from
// their columns. So the pair (c[j], c[j + p/2]) is just the plaintext
// bigram in disguise and inherits its uneven English distribution. For
// an odd period the halves are offset by one letter, and the two nearest
// offsets each carry part of that signal (which is why odd periods need
// more text; see practicalcryptography.com, "Cryptanalysis of the Bifid
// cipher").
//
// For each candidate period we collect those in-block letter pairs and
// measure how uneven they are: the pair index of coincidence, scaled so
// random text sits near 1.0. The true period stands out. The user picks;
// nothing is chosen for them.

export interface PeriodCandidate {
  // 0 = the whole message as one block.
  period: number;
  // Pair index of coincidence × 625: ≈1 for random pairs, higher when
  // the pairs follow English bigrams.
  score: number;
  // Pairs the score was measured on.
  pairs: number;
}

const MIN_PERIOD = 2;
const MAX_PERIOD = 20;

// The in-block pair offsets a period produces.
export const pairOffsets = (period: number): number[] => (period % 2 === 0
  ? [period / 2]
  : [(period - 1) / 2, (period + 1) / 2].filter((offset) => offset > 0));

// The letter pairs (as cell indices 0..24) a candidate period ties
// together, block by block.
const pairsFor = (cells: number[], period: number): number[] => {
  const pairs: number[] = [];
  for (let start = 0; start < cells.length; start += period) {
    const length = Math.min(period, cells.length - start);
    // The short last block has its own half-length.
    for (const offset of pairOffsets(length)) {
      for (let j = 0; j + offset < length && j < offset; j += 1) {
        pairs.push(cells[start + j] * 25 + cells[start + j + offset]);
      }
    }
  }
  return pairs;
};

export const pairCoincidence = (pairs: number[]): number => {
  if (pairs.length < 2) {
    return 0;
  }
  const counts = new Map<number, number>();
  for (const pair of pairs) {
    counts.set(pair, (counts.get(pair) ?? 0) + 1);
  }
  let sum = 0;
  counts.forEach((count) => {
    sum += count * (count - 1);
  });
  return (625 * sum) / (pairs.length * (pairs.length - 1));
};

// Every candidate period with its score, best first. `letters` is the
// cleaned ciphertext (A–Z, no J). Cell identity is all that matters, so
// the letters stand in for their unknown square cells.
export const rankPeriods = (letters: string): PeriodCandidate[] => {
  const cells = letters
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .map((letter) => letter.charCodeAt(0) - 65);
  if (cells.length < 8) {
    return [];
  }
  const maxPeriod = Math.min(MAX_PERIOD, Math.floor(cells.length / 2));
  const candidates: PeriodCandidate[] = [];
  for (let period = MIN_PERIOD; period <= maxPeriod; period += 1) {
    const pairs = pairsFor(cells, period);
    candidates.push({ period, score: pairCoincidence(pairs), pairs: pairs.length });
  }
  if (cells.length > MAX_PERIOD) {
    const pairs = pairsFor(cells, cells.length);
    candidates.push({ period: 0, score: pairCoincidence(pairs), pairs: pairs.length });
  }
  return candidates.sort((a, b) => b.score - a.score || a.period - b.period);
};
