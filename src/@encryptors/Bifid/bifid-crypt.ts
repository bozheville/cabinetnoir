// Bifid and Trifid ciphers (Félix Delastelle, 1895 and 1902).
//
// Bifid: every letter becomes its row and column in a keyed 5x5
// Polybius square. Inside each block of `period` letters, all the row
// digits are written first, then all the column digits; that stream is
// read again in pairs, and each pair is looked up in the same square.
// Each ciphertext letter therefore mixes halves of two plaintext letters:
// fractionation without a second key.
//
// Trifid: the same idea in three dimensions. A keyed 3x3x3 cube of 27
// symbols (A–Z and '+') gives each letter a layer, a row and a column,
// so the stream has three rows and is re-read in triples.
//
// Period 0 means "the whole message is one block" (Delastelle's own
// examples use short blocks; the textbook examples often use one block).
//
// Pure string in / string out, shared by the tool, the cracker, the
// worked examples and the challenges.

import {
  buildSquare,
  foldForSquare,
} from '@encryptors/shared/polybius';

export type BifidMode = 'bifid' | 'trifid';

export interface BifidCryptProps {
  input: string;
  // Square (or cube) keyword; empty gives the plain alphabet order.
  key?: string;
  // Block length; 0 (or anything at least the text length) = one block.
  period?: number;
  mode?: BifidMode;
  // A ready 25-letter square (or 27-symbol cube) that overrides the key:
  // the cracker hand-off and its previews use it.
  square?: string;
}

export const TRIFID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ+';

// The 5x5 Bifid square: keyword letters first, J folded into I.
export const bifidSquare = (key: string = ''): string => buildSquare(key, { size: 5 });

// The 27-symbol Trifid cube, layer by layer, row by row: keyword symbols
// first (deduplicated), the rest of A–Z and '+' after them.
export const trifidCube = (key: string = ''): string => {
  const cube: string[] = [];
  for (const char of key.toUpperCase()) {
    if (TRIFID_ALPHABET.includes(char) && !cube.includes(char)) cube.push(char);
  }
  for (const char of TRIFID_ALPHABET) {
    if (!cube.includes(char)) cube.push(char);
  }
  return cube.join('');
};

// Plaintext cleaning per mode: Bifid keeps A–Z with J read as I; Trifid
// keeps A–Z and the '+' symbol, J included.
export const cleanBifidText = (text: string, mode: BifidMode = 'bifid'): string => {
  const upper = text.toUpperCase();
  if (mode === 'trifid') {
    return upper.replace(/[^A-Z+]/g, '');
  }
  return upper
    .split('')
    .map((char) => foldForSquare(char))
    .join('')
    .replace(/[^A-Z]/g, '');
};

const dimensionOf = (mode: BifidMode): number => (mode === 'trifid' ? 3 : 2);

// A symbol's coordinates, each 1..side: [row, column] in the square,
// [layer, row, column] in the cube.
export const coordinatesOf = (index: number, mode: BifidMode): number[] => (mode === 'trifid'
  ? [Math.floor(index / 9) + 1, Math.floor((index % 9) / 3) + 1, (index % 3) + 1]
  : [Math.floor(index / 5) + 1, (index % 5) + 1]);

export const indexOfCoordinates = (coords: number[], mode: BifidMode): number => (mode === 'trifid'
  ? (coords[0] - 1) * 9 + (coords[1] - 1) * 3 + (coords[2] - 1)
  : (coords[0] - 1) * 5 + (coords[1] - 1));

// Splits the letters into blocks of `period` (0 = one block).
export const blocksOf = (letters: string, period: number = 0): string[] => {
  if (!letters) {
    return [];
  }
  const size = period > 0 ? period : letters.length;
  const blocks: string[] = [];
  for (let start = 0; start < letters.length; start += size) {
    blocks.push(letters.slice(start, start + size));
  }
  return blocks;
};

export const resolveGrid = ({ key = '', mode = 'bifid', square }: BifidCryptProps): string => {
  const expected = mode === 'trifid' ? 27 : 25;
  if (square && square.length === expected) {
    return square.toUpperCase();
  }
  return mode === 'trifid' ? trifidCube(key) : bifidSquare(key);
};

// The coordinate rows of one block: rows[d][i] is coordinate d of letter
// i. The tool's workings panel draws exactly these rows.
export const blockRows = (block: string, grid: string, mode: BifidMode): number[][] => {
  const dimension = dimensionOf(mode);
  const rows: number[][] = Array.from({ length: dimension }, () => []);
  for (const letter of block) {
    const coords = coordinatesOf(grid.indexOf(letter), mode);
    coords.forEach((value, d) => rows[d].push(value));
  }
  return rows;
};

const encryptBlock = (block: string, grid: string, mode: BifidMode): string => {
  const dimension = dimensionOf(mode);
  const stream = blockRows(block, grid, mode).flat();
  let output = '';
  for (let i = 0; i < stream.length; i += dimension) {
    output += grid[indexOfCoordinates(stream.slice(i, i + dimension), mode)];
  }
  return output;
};

const decryptBlock = (block: string, grid: string, mode: BifidMode): string => {
  const dimension = dimensionOf(mode);
  const stream = block
    .split('')
    .flatMap((letter) => coordinatesOf(grid.indexOf(letter), mode));
  const length = block.length;
  let output = '';
  for (let i = 0; i < length; i += 1) {
    const coords = Array.from({ length: dimension }, (_, d) => stream[d * length + i]);
    output += grid[indexOfCoordinates(coords, mode)];
  }
  return output;
};

export const bifidEncrypt = (props: BifidCryptProps): string => {
  const mode = props.mode ?? 'bifid';
  const grid = resolveGrid(props);
  const letters = cleanBifidText(props.input, mode).split('')
    .filter((letter) => grid.includes(letter)).join('');
  return blocksOf(letters, props.period ?? 0)
    .map((block) => encryptBlock(block, grid, mode))
    .join('');
};

export const bifidDecrypt = (props: BifidCryptProps): string => {
  const mode = props.mode ?? 'bifid';
  const grid = resolveGrid(props);
  const letters = cleanBifidText(props.input, mode).split('')
    .filter((letter) => grid.includes(letter)).join('');
  return blocksOf(letters, props.period ?? 0)
    .map((block) => decryptBlock(block, grid, mode))
    .join('');
};
