// Bifid square recovery: guided, user-triggered improvement passes.
//
// The period is known (step 1), so only the 25-cell square is missing.
// "Improve once" tries every cell swap and keeps the best one if the
// trigram score rises, so the user watches the preview turn readable.
// "Keep climbing" runs a seeded simulated-annealing search (random swaps,
// a slowly cooling chance to accept a worse square). Bifid needs that:
// one swap moves halves of many letters at once, so plain hill-climbing
// stalls early.
//
// Speed matters (tens of thousands of trial decryptions per click), so
// the ciphertext is "compiled" once per period: for every plaintext
// letter we store which two ciphertext coordinates make it up. A trial
// decryption is then two table lookups per letter.
import { bifidDecrypt } from '../bifid-crypt';
import { scoreTrigrams, trigramScore } from '@encryptors/shared/analysis';

const ALPHABET_25 = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';

export const squareToKey = (square: string[]): string => square.join('');

export const keyToSquare = (key: string): string[] => {
  const keyUpper = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  return [...new Set([...keyUpper.split(''), ...ALPHABET_25.split('')])].slice(0, 25);
};

// Small deterministic PRNG (mulberry32) so a seed replays the same
// search; the UI passes a fresh seed per run.
export const seededRandom = (seed: number): (() => number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const randomSquare = (random: () => number = Math.random): string[] => {
  const letters = ALPHABET_25.split('');
  for (let i = letters.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
};

export const decryptWith = (square: string[], ciphertext: string, period: number): string =>
  bifidDecrypt({ input: ciphertext, square: squareToKey(square), period });

// The 0-100 English-likeness meter shown to the user.
export const scoreSquare = (square: string[], ciphertext: string, period: number): number =>
  scoreTrigrams(decryptWith(square, ciphertext, period));

// Trigram log-frequencies indexed by 25-letter cell alphabet (I/J
// merged), built once.
let TRIGRAMS_25: Float64Array | null = null;
const trigrams25 = (): Float64Array => {
  if (!TRIGRAMS_25) {
    TRIGRAMS_25 = new Float64Array(25 * 25 * 25);
    for (let a = 0; a < 25; a += 1) {
      for (let b = 0; b < 25; b += 1) {
        for (let c = 0; c < 25; c += 1) {
          TRIGRAMS_25[(a * 25 + b) * 25 + c] = trigramScore(
            ALPHABET_25[a] + ALPHABET_25[b] + ALPHABET_25[c],
          );
        }
      }
    }
  }
  return TRIGRAMS_25;
};

interface Compiled {
  // Ciphertext as 25-alphabet letter ids.
  cipher: Uint8Array;
  // For plaintext letter i: the ciphertext letter and the coordinate
  // (0 = row, 1 = column) giving its row, then the same for its column.
  rowFrom: Uint16Array;
  rowCoord: Uint8Array;
  colFrom: Uint16Array;
  colCoord: Uint8Array;
}

const compile = (ciphertext: string, period: number): Compiled => {
  const letters = ciphertext.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const n = letters.length;
  const cipher = new Uint8Array(n);
  for (let i = 0; i < n; i += 1) cipher[i] = ALPHABET_25.indexOf(letters[i]);
  const rowFrom = new Uint16Array(n);
  const rowCoord = new Uint8Array(n);
  const colFrom = new Uint16Array(n);
  const colCoord = new Uint8Array(n);
  const size = period > 0 ? period : n;
  for (let start = 0; start < n; start += size) {
    const length = Math.min(size, n - start);
    for (let i = 0; i < length; i += 1) {
      // The block's stream is [all rows, all columns] of the plaintext,
      // and also the ciphertext coordinates read pair by pair.
      const rowPos = i;
      const colPos = length + i;
      rowFrom[start + i] = start + (rowPos >> 1);
      rowCoord[start + i] = rowPos & 1;
      colFrom[start + i] = start + (colPos >> 1);
      colCoord[start + i] = colPos & 1;
    }
  }
  return { cipher, rowFrom, rowCoord, colFrom, colCoord };
};

// Fitness of a square given as letter-id → cell (position table).
const fitnessOf = (compiled: Compiled, position: Uint8Array, grid: Uint8Array, plain: Uint8Array): number => {
  const { cipher, rowFrom, rowCoord, colFrom, colCoord } = compiled;
  const n = cipher.length;
  for (let i = 0; i < n; i += 1) {
    const a = position[cipher[rowFrom[i]]];
    const b = position[cipher[colFrom[i]]];
    const row = rowCoord[i] === 0 ? (a / 5) | 0 : a % 5;
    const column = colCoord[i] === 0 ? (b / 5) | 0 : b % 5;
    plain[i] = grid[row * 5 + column];
  }
  const table = trigrams25();
  let sum = 0;
  for (let i = 0; i + 2 < n; i += 1) {
    sum += table[(plain[i] * 25 + plain[i + 1]) * 25 + plain[i + 2]];
  }
  return sum;
};

const toGrid = (square: string[]): Uint8Array =>
  Uint8Array.from(square.map((letter) => ALPHABET_25.indexOf(letter)));

const positionsOf = (grid: Uint8Array): Uint8Array => {
  const position = new Uint8Array(25);
  grid.forEach((letter, cell) => {
    position[letter] = cell;
  });
  return position;
};

const fromGrid = (grid: Uint8Array): string[] => Array.from(grid, (id) => ALPHABET_25[id]);

const swapCells = (grid: Uint8Array, position: Uint8Array, i: number, j: number): void => {
  const a = grid[i];
  const b = grid[j];
  grid[i] = b;
  grid[j] = a;
  position[a] = j;
  position[b] = i;
};

// A search move: mostly a two-cell swap, sometimes a whole row or
// column swap (a big jump that keeps most letter pairs intact). Every
// move is its own inverse, so a rejected move is undone by replaying it.
type Move = { kind: 0 | 1 | 2; a: number; b: number };

const pickMove = (random: () => number): Move => {
  const roll = random();
  const span = roll < 0.9 ? 25 : 5;
  const a = Math.floor(random() * span);
  let b = Math.floor(random() * (span - 1));
  if (b >= a) b += 1;
  return { kind: roll < 0.9 ? 0 : roll < 0.95 ? 1 : 2, a, b };
};

const applyMove = (grid: Uint8Array, position: Uint8Array, move: Move): void => {
  if (move.kind === 0) {
    swapCells(grid, position, move.a, move.b);
    return;
  }
  for (let k = 0; k < 5; k += 1) {
    if (move.kind === 1) {
      swapCells(grid, position, move.a * 5 + k, move.b * 5 + k);
    } else {
      swapCells(grid, position, k * 5 + move.a, k * 5 + move.b);
    }
  }
};

// One best-improvement pass over all 300 swaps.
export const improveOnce = (
  square: string[],
  ciphertext: string,
  period: number,
): { square: string[]; score: number; improved: boolean } => {
  const compiled = compile(ciphertext, period);
  const grid = toGrid(square);
  const position = positionsOf(grid);
  const plain = new Uint8Array(compiled.cipher.length);
  let best = fitnessOf(compiled, position, grid, plain);
  let bestSwap: [number, number] | null = null;
  for (let i = 0; i < 24; i += 1) {
    for (let j = i + 1; j < 25; j += 1) {
      swapCells(grid, position, i, j);
      const value = fitnessOf(compiled, position, grid, plain);
      if (value > best) {
        best = value;
        bestSwap = [i, j];
      }
      swapCells(grid, position, i, j);
    }
  }
  if (bestSwap) {
    swapCells(grid, position, bestSwap[0], bestSwap[1]);
  }
  const next = bestSwap ? fromGrid(grid) : square;
  return { square: next, score: scoreSquare(next, ciphertext, period), improved: !!bestSwap };
};

// Simulated annealing from the current square. Returns the best square
// seen; deterministic for a given seed.
export const autoImprove = (
  square: string[],
  ciphertext: string,
  period: number,
  {
    seed = 1,
    iterations = 200000,
    temperature: startTemperature = 0.035,
  }: { seed?: number; iterations?: number; temperature?: number } = {},
): { square: string[]; score: number } => {
  const random = seededRandom(seed);
  const compiled = compile(ciphertext, period);
  const length = Math.max(1, compiled.cipher.length - 2);
  const grid = toGrid(square);
  const position = positionsOf(grid);
  const plain = new Uint8Array(compiled.cipher.length);
  let currentFit = fitnessOf(compiled, position, grid, plain);
  let best = Uint8Array.from(grid);
  let bestFit = currentFit;
  for (let step = 0; step < iterations; step += 1) {
    const temperature = startTemperature * (1 - step / iterations);
    const move = pickMove(random);
    applyMove(grid, position, move);
    const candidateFit = fitnessOf(compiled, position, grid, plain);
    const delta = (candidateFit - currentFit) / length;
    if (delta >= 0 || (temperature > 0 && random() < Math.exp(delta / temperature))) {
      currentFit = candidateFit;
      if (currentFit > bestFit) {
        best = Uint8Array.from(grid);
        bestFit = currentFit;
      }
    } else {
      applyMove(grid, position, move);
    }
  }
  const result = fromGrid(best);
  return { square: result, score: scoreSquare(result, ciphertext, period) };
};
