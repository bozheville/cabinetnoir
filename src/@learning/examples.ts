// Worked examples for the Learn tab, embeddable in markdown via
// {{example:<id>}}. Data-driven: the columns come from the entry, so other
// ciphers can define their own step tables. Row values are computed from
// the cipher implementations at module load, so examples can never drift
// from the tool's behaviour.
import { DEFAULT_ALPHABET, vigenereEncrypt } from '@encryptors/Vigenere/vigenere-encryption';
import {
  DEFAULT_ALPHABET as BEAUFORT_ALPHABET,
  beaufortEncrypt,
} from '@encryptors/Beaufort/beaufort-crypt';
import {
  autokeyEncrypt,
  autokeyKeystream,
} from '@encryptors/Autokey/autokey-crypt';
import { rotate, mod, getAffineAlphabet } from '@encryptors/utils';
import { monoalphabeticEncrypt } from '@encryptors/Monoalphabetic/monoalphabetic-crypt';
import {
  albertiEncrypt,
  rotateDisc,
  ALBERTI_STATIC_DISC,
  ALBERTI_DYNAMIC_DISC,
} from '@encryptors/Alberti/alberti-crypt';
import { morseEncoding } from '@encryptors/Morse/morse-encoding';
import { keywordAlphabet } from '@encryptors/Keyword/keyword-crypt';
import { saknussemmEncrypt } from '@encryptors/Saknussemm/saknussemm-crypt';
import {
  columnOrder,
  normalizeTranspositionKey,
} from '@encryptors/shared/transposition';
import { playfairEncrypt } from '@encryptors/Playfair/playfair-encryption';
import { adfgvxEncrypt } from '@encryptors/Adfgvx/adfgvx-encryption';
import {
  buildSquare,
  toCoordinates,
} from '@encryptors/shared/polybius';
import {
  nihilistKeyNumbers,
  noCarryAdd,
} from '@encryptors/Nihilist/nihilist-crypt';
import {
  bifidEncrypt,
  bifidSquare,
  blockRows,
  blocksOf,
  cleanBifidText,
} from '@encryptors/Bifid/bifid-crypt';
import {
  deriveVicKeys,
  vicKeyHandoff,
} from '@encryptors/Vic/vic-crypt';
import { createEnigmaMachine, enigmaPass } from '@learning/enigma-machine';

export interface WorkedExampleColumn {
  // Stable key of the column.
  key: string;
  // i18n key of the column heading.
  labelKey: string;
}

export interface WorkedExample {
  id: string;
  cipher: string;
  // Clean letters only (the worked example shows the letter stream).
  input: string;
  key: string;
  alphabet: string;
  mode: 'encrypt' | 'decrypt';
  columns: WorkedExampleColumn[];
  // One row per input letter; cells are plain strings.
  rows: string[][];
  // Glyph ciphers (pigpen): render the listed columns' cells as SVG
  // glyphs of this variant instead of plain text.
  glyphVariant?: string;
  glyphColumns?: string[];
}

// i18n keys for generic column headings.
export const EXAMPLE_COLUMN_LABELS = {
  plain: 'learning.example.columns.plain',
  key: 'learning.example.columns.key',
  shift: 'learning.example.columns.shift',
  result: 'learning.example.columns.result',
};

const vigenereRows = (input: string, key: string, alphabet: string): string[][] => {
  const shiftOf = (plain: string, keyLetter: string) =>
    (alphabet.indexOf(keyLetter) - alphabet.indexOf(plain) + alphabet.length) % alphabet.length;

  return input.split('').map((plain, index) => {
    const keyLetter = key[index % key.length];
    return [
      plain,
      keyLetter,
      String(shiftOf(plain, keyLetter)),
      vigenereEncrypt(plain, keyLetter, alphabet),
    ];
  });
};

// Caesar: one fixed shift for the whole message. Mirrors the tool: the
// target alphabet is the source alphabet rotated by the shift amount.
const LATIN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const caesarRows = (input: string, rotation: number, alphabet: string): string[][] => {
  const targetAlphabet = rotate(alphabet, rotation);
  return input.split('').map((plain) => [
    plain,
    String(rotation),
    monoalphabeticEncrypt({
      alphabet,
      targetAlphabet,
      input: plain,
    }),
  ]);
};

const buildCaesarExample = (
  id: string,
  input: string,
  rotation: number,
  alphabet: string = LATIN_ALPHABET,
): WorkedExample => ({
  id,
  cipher: 'caesar',
  input,
  key: String(rotation),
  alphabet,
  mode: 'encrypt',
  columns: [
    { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
    { key: 'shift', labelKey: EXAMPLE_COLUMN_LABELS.shift },
    { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
  ],
  rows: caesarRows(input, rotation, alphabet),
});

// Alberti: the movable disc turns after every chunk, so the disc column
// shows the alignment (outer A over inner letter) that was in force.
// Each chunk is encrypted exactly like the tool does — one period long.
const buildAlbertiExample = (
  id: string,
  input: string,
  iterationStep: number,
  period: number,
): WorkedExample => {
  const rows: string[][] = [];
  let roundAlphabet = ALBERTI_DYNAMIC_DISC;
  for (let index = 0; index < input.length; index += period) {
    const chunk = input.slice(index, index + period);
    const cipher = albertiEncrypt({
      input: chunk,
      isDecryptMode: false,
      staticDisc: ALBERTI_STATIC_DISC,
      dynamicDisc: roundAlphabet,
      iterationStep,
      period: chunk.length,
    });
    chunk.split('').forEach((plain, position) => {
      rows.push([plain, `A→${roundAlphabet[0]}`, cipher[position]]);
    });
    roundAlphabet = rotateDisc(roundAlphabet, iterationStep);
  }

  return {
    id,
    cipher: 'alberti',
    input,
    key: `${iterationStep}/${period}`,
    alphabet: ALBERTI_STATIC_DISC,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'disc', labelKey: 'learning.example.columns.disc' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

const buildVigenereExample = (
  id: string,
  input: string,
  key: string,
  alphabet: string = DEFAULT_ALPHABET,
): WorkedExample => ({
  id,
  cipher: 'vigenere',
  input,
  key,
  alphabet,
  mode: 'encrypt',
  columns: [
    { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
    { key: 'key', labelKey: EXAMPLE_COLUMN_LABELS.key },
    { key: 'shift', labelKey: EXAMPLE_COLUMN_LABELS.shift },
    { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
  ],
  rows: vigenereRows(input, key, alphabet),
});

// Beaufort: C = K − P — the middle column shows the subtraction the
// tabula row performs, mirrored against Vigenère's addition.
const buildBeaufortExample = (
  id: string,
  input: string,
  key: string,
  alphabet: string = BEAUFORT_ALPHABET,
): WorkedExample => ({
  id,
  cipher: 'beaufort',
  input,
  key,
  alphabet,
  mode: 'encrypt',
  columns: [
    { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
    { key: 'key', labelKey: EXAMPLE_COLUMN_LABELS.key },
    { key: 'formula', labelKey: 'learning.example.columns.formula' },
    { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
  ],
  rows: input.split('').map((plain, index) => {
    const keyLetter = key[index % key.length];
    const difference = (alphabet.indexOf(keyLetter) - alphabet.indexOf(plain) + alphabet.length)
      % alphabet.length;
    return [plain, keyLetter, String(difference), beaufortEncrypt(plain, keyLetter, alphabet)];
  }),
});

// Autokey: the keystream is the primer followed by the plaintext itself —
// the middle column shows it growing, which is the whole idea.
const buildAutokeyExample = (
  id: string,
  input: string,
  primer: string,
  alphabet: string = BEAUFORT_ALPHABET,
): WorkedExample => {
  const stream = autokeyKeystream(input, primer, alphabet);
  return {
    id,
    cipher: 'autokey',
    input,
    key: primer,
    alphabet,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'keystream', labelKey: 'learning.example.columns.keystream' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows: input.split('').map((plain, index) => [
      plain,
      stream[index],
      autokeyEncrypt(plain, stream[index], alphabet),
    ]),
  };
};

// Affine: every letter x is mapped to (a·x + b) mod 26; the middle
// column shows that number so the linear rule stays visible.
const buildAffineExample = (
  id: string,
  input: string,
  multiplier: number,
  shift: number,
): WorkedExample => {
  const alphabet = LATIN_ALPHABET;
  const targetAlphabet = getAffineAlphabet({ alphabet, multiplier, shift });
  const rows = input.split('').map((plain) => {
    const x = alphabet.indexOf(plain);
    return [
      plain,
      String(mod(multiplier * x + shift, alphabet.length)),
      targetAlphabet[x],
    ];
  });

  return {
    id,
    cipher: 'affine',
    input,
    key: `${multiplier}/${shift}`,
    alphabet,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'formula', labelKey: 'learning.example.columns.formula' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

// Keyword substitution: the cipher alphabet spells the keyword first;
// the "source" column shows which letters came from the keyword and
// which are the plain remainder.
const buildKeywordExample = (
  id: string,
  input: string,
  keyword: string,
): WorkedExample => {
  const alphabet = LATIN_ALPHABET;
  const targetAlphabet = keywordAlphabet(keyword);
  const keywordLetters = new Set(targetAlphabet.slice(0, keyword.replace(/[^A-Z]/gi, '').length).split(''));
  const rows = input.split('').map((plain) => [
    plain,
    keywordLetters.has(targetAlphabet[alphabet.indexOf(plain)]) ? 'K' : '·',
    targetAlphabet[alphabet.indexOf(plain)],
  ]);

  return {
    id,
    cipher: 'keyword',
    input,
    key: keyword,
    alphabet,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'source', labelKey: 'learning.example.columns.source' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

// Atbash: the mirror mapping x ↔ 25 − x; the index column makes the
// complement visible.
const buildAtbashExample = (id: string, input: string): WorkedExample => {
  const alphabet = LATIN_ALPHABET;
  const rows = input.split('').map((plain) => {
    const x = alphabet.indexOf(plain);
    return [plain, `${x} ↔ ${alphabet.length - 1 - x}`, alphabet[alphabet.length - 1 - x]];
  });

  return {
    id,
    cipher: 'atbash',
    input,
    key: '',
    alphabet,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'index', labelKey: 'learning.example.columns.index' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

// Morse: an encoding, not a cipher — each letter has its own symbol
// pattern, so the "worked example" is a lookup table in miniature.
const buildMorseExample = (id: string, input: string): WorkedExample => ({
  id,
  cipher: 'morse',
  input,
  key: '',
  alphabet: '',
  mode: 'encrypt',
  columns: [
    { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
    { key: 'symbol', labelKey: 'learning.example.columns.symbol' },
  ],
  rows: input.split('').map((plain) => {
    const encoded = morseEncoding(plain, { dotSymbol: '•', dashSymbol: '-' });
    return [plain, encoded];
  }),
});

// Pigpen: the ciphertext is graphics — the result column renders as SVG
// glyphs (see WorkedExample's glyph columns).
const buildPigpenExample = (id: string, input: string): WorkedExample => ({
  id,
  cipher: 'pigpen',
  input,
  key: '',
  alphabet: '',
  mode: 'encrypt',
  glyphVariant: 'masonic',
  glyphColumns: ['glyph'],
  columns: [
    { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
    { key: 'glyph', labelKey: 'learning.example.columns.glyph' },
  ],
  rows: input.split('').map((plain) => [plain, plain]),
});

// Base64: three bytes become four characters, so the example walks
// the input in 3-byte chunks — the last one usually padded.
const buildBase64Example = (id: string, input: string): WorkedExample => {
  const chunks = input.match(/.{1,3}/g) ?? [];
  return {
    id,
    cipher: 'base64',
    input,
    key: '',
    alphabet: '',
    mode: 'encrypt',
    columns: [
      { key: 'chunk', labelKey: 'learning.example.columns.chunk' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows: chunks.map((chunk) => [chunk, btoa(chunk)]),
  };
};

// ROT13: a fixed half-turn of the alphabet; the shift column repeats
// 13 to make the self-inverse symmetry visible.
const buildRot13Example = (id: string, input: string): WorkedExample => {
  const alphabet = LATIN_ALPHABET;
  const targetAlphabet = rotate(alphabet, 13);
  return {
    id,
    cipher: 'rot13',
    input,
    key: '13',
    alphabet,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'shift', labelKey: EXAMPLE_COLUMN_LABELS.shift },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows: input.split('').map((plain) => [
      plain,
      '13',
      targetAlphabet[alphabet.indexOf(plain)],
    ]),
  };
};

// Playfair: letters travel in digraphs, so each row is a plaintext
// pair and its resulting pair.
const buildPlayfairExample = (
  id: string,
  input: string,
  key: string,
): WorkedExample => {
  const results = playfairEncrypt(input, key).split(' ');
  const pairs = input.toUpperCase().replace(/J/g, 'I').match(/.{1,2}/g) ?? [];
  return {
    id,
    cipher: 'playfair',
    input,
    key,
    alphabet: '',
    mode: 'encrypt',
    columns: [
      { key: 'pair', labelKey: 'learning.example.columns.pair' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows: pairs.map((pair, index) => [pair, results[index]]),
  };
};

// Enigma: the machine steps before each letter is enciphered, so every
// row shows the rotor window as the operator would see it at that
// keypress — the rolling right rotor is the whole idea.
const buildEnigmaExample = (
  id: string,
  input: string,
  key: string,
): WorkedExample => {
  const machine = createEnigmaMachine();
  machine.setPositions(key);
  const rows = input.split('').map((plain) => {
    machine.rotate();
    return [plain, machine.getPositions(), enigmaPass(machine, plain)];
  });

  return {
    id,
    cipher: 'enigma',
    input,
    key,
    alphabet: '',
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'positions', labelKey: 'learning.example.columns.positions' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

// ADFGVX: every letter fractionates into two square coordinates, and the
// running fractionated text shows how the columnar transposition will
// later shuffle it. The key carries both keys ("SQUARE TRANSPOSITION").
const buildAdfgvxExample = (
  id: string,
  input: string,
  key: string,
): WorkedExample => {
  const [squareKey, transpositionKey] = key.split(' ');
  const plain = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z0-9]/g, '');
  const square = squareKey;
  let fractionated = '';
  const rows = plain.split('').map((letter) => {
    const pair = adfgvxEncrypt(letter, square, 'A', 'adfgvx').slice(0, 2);
    fractionated += pair;
    return [letter, pair, fractionated];
  });

  return {
    id,
    cipher: 'adfgvx',
    input,
    key,
    alphabet: '',
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'coords', labelKey: 'learning.example.columns.coords' },
      { key: 'fractionated', labelKey: 'learning.example.columns.fractionated' },
    ],
    rows,
  };
};

export // Columnar transposition: one row per plaintext letter. The letter is
// written into a column of the grid; reading the columns in keyword
// order moves it to a new position in the ciphertext. Transposition
// never changes a letter — only its place — which is exactly what the
// two number columns make visible.
const buildColumnarExample = (
  id: string,
  input: string,
  keyword: string,
): WorkedExample => {
  const letters = input.toUpperCase().replace(/[^A-Z]/g, '');
  const normalized = normalizeTranspositionKey(keyword);
  const order = columnOrder(normalized);
  const width = order.length;
  const rowsCount = Math.ceil(letters.length / width);
  // positionOf[sourceColumn] = 1-based reading position of that column.
  const positionOf: number[] = [];
  order.forEach((sourceColumn, readPosition) => {
    positionOf[sourceColumn] = readPosition + 1;
  });

  const rows = letters.split('').map((plain, index) => {
    const row = Math.floor(index / width);
    const column = index % width;
    // Ciphertext position: the letter's column is read at
    // `positionOf[column]`, and it sits at height `row` within it.
    const cipherPosition = (positionOf[column] - 1) * rowsCount + row + 1;
    return [plain, String(column + 1), String(cipherPosition)];
  });

  return {
    id,
    cipher: 'columnar',
    input: letters,
    key: normalized,
    alphabet: LATIN_ALPHABET,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'column', labelKey: 'learning.example.columns.column' },
      { key: 'position', labelKey: 'learning.example.columns.position' },
    ],
    rows,
  };
};

// Rail fence: one row per plaintext letter — which rail of the fence it
// sits on and which ciphertext position it lands at. Same teaching
// pattern as the columnar example: the letters never change, only the
// place does, and the offset variant moves the whole zigzag start.
const buildRailFenceExample = (
  id: string,
  input: string,
  rails: number,
  offset: number,
): WorkedExample => {
  const letters = input.toUpperCase().replace(/[^A-Z]/g, '');
  // The zigzag pattern, identical to the shared engine's walk.
  const pattern: number[] = [];
  let row = Math.min(offset, rails - 1);
  let direction = row === rails - 1 ? -1 : 1;
  for (let index = 0; index < letters.length; index += 1) {
    pattern.push(row);
    row += direction;
    if (row === rails - 1 || row === 0) {
      direction = -direction;
    }
  }
  // Ciphertext positions: rails read top to bottom, letters in order.
  const railCounts = new Array(rails).fill(0) as number[];
  pattern.forEach((rail) => { railCounts[rail] += 1; });
  const railStarts: number[] = [];
  let cursor = 1;
  for (let rail = 0; rail < rails; rail += 1) {
    railStarts.push(cursor);
    cursor += railCounts[rail];
  }
  const railCursors = new Array(rails).fill(0) as number[];
  const rows = letters.split('').map((plain, index) => {
    const rail = pattern[index];
    const position = railStarts[rail] + railCursors[rail];
    railCursors[rail] += 1;
    return [plain, String(rail + 1), String(position)];
  });

  return {
    id,
    cipher: 'railFence',
    input: letters,
    key: `${rails}/${offset}`,
    alphabet: LATIN_ALPHABET,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'rail', labelKey: 'learning.example.columns.rail' },
      { key: 'position', labelKey: 'learning.example.columns.position' },
    ],
    rows,
  };
};

// Polybius square: every plaintext letter becomes its coordinate pair,
// and the running pair stream shows the ciphertext taking shape — a
// substitution wearing a grid.
const buildPolybiusExample = (
  id: string,
  input: string,
  keyword: string,
): WorkedExample => {
  const square = buildSquare(keyword, { size: 5 });
  const letters = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  let stream = '';
  const rows = letters.split('').map((letter) => {
    const pair = toCoordinates(letter, square);
    stream += stream ? ` ${pair}` : pair;
    return [letter, pair, stream];
  });

  return {
    id,
    cipher: 'polybius',
    input: letters,
    key: keyword,
    alphabet: square,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'coords', labelKey: 'learning.example.columns.coords' },
      { key: 'fractionated', labelKey: 'learning.example.columns.fractionated' },
    ],
    rows,
  };
};

// Nihilist: each row shows the addition the cipher is named for — the
// plaintext's coordinate number plus the repeating key's number, added
// digit by digit without carry.
const buildNihilistExample = (
  id: string,
  input: string,
  squareKey: string,
  key: string,
): WorkedExample => {
  const square = buildSquare(squareKey, { size: 5 });
  const letters = input.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const keyNumbers = nihilistKeyNumbers(key, squareKey);
  const rows = letters.split('').map((letter, index) => {
    const plainPair = toCoordinates(letter, square);
    const plain = Number(plainPair);
    const keyNumber = keyNumbers[index % keyNumbers.length];
    return [
      letter,
      plainPair,
      String(keyNumber),
      String(noCarryAdd(plain, keyNumber)),
    ];
  });

  return {
    id,
    cipher: 'nihilist',
    input: letters,
    key: `${squareKey} ${key}`.trim(),
    alphabet: square,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'plainNumber', labelKey: 'learning.example.columns.plainNumber' },
      { key: 'keyNumber', labelKey: 'learning.example.columns.keyNumber' },
      { key: 'sum', labelKey: 'learning.example.columns.sum' },
    ],
    rows,
  };
};

// Bifid: one row per letter. Within each block the letter's own
// coordinates sit next to the pair re-read from the block's row-then-
// column stream at the same position, and the cipher letter that pair
// names. The key carries "KEYWORD/period" for the tool.
const buildBifidExample = (
  id: string,
  input: string,
  key: string,
  period: number,
): WorkedExample => {
  const square = bifidSquare(key);
  const letters = cleanBifidText(input);
  const cipher = bifidEncrypt({ input: letters, key, period });
  const rows: string[][] = [];
  let offset = 0;
  for (const block of blocksOf(letters, period)) {
    const coords = blockRows(block, square, 'bifid');
    const stream = coords.flat();
    block.split('').forEach((letter, index) => {
      rows.push([
        letter,
        `${coords[0][index]}${coords[1][index]}`,
        `${stream[index * 2]}${stream[index * 2 + 1]}`,
        cipher[offset + index],
      ]);
    });
    offset += block.length;
  }
  return {
    id,
    cipher: 'bifid',
    input: letters,
    key: `${key}/${period}`,
    alphabet: square,
    mode: 'encrypt',
    columns: [
      { key: 'plain', labelKey: EXAMPLE_COLUMN_LABELS.plain },
      { key: 'coords', labelKey: 'learning.example.columns.rowColumn' },
      { key: 'pair', labelKey: 'learning.example.columns.rereadPair' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows,
  };
};

// Saknussemm: the example walks the reversed stream through the grid
// one cluster at a time — each row adds one column's letters, in print
// order. The key carries the shape ("width/perLine") for the tool.
const buildSaknussemmExample = (
  id: string,
  input: string,
  clusterWidth: number,
  clustersPerLine: number,
): WorkedExample => {
  const shape = { clusterWidth, clustersPerLine };
  const clusters = saknussemmEncrypt(input, shape)
    .split('\n')
    .flatMap((line) => line.split(' '));
  return {
    id,
    cipher: 'saknussemm',
    input,
    key: `${clusterWidth}/${clustersPerLine}`,
    alphabet: '',
    mode: 'encrypt',
    columns: [
      { key: 'cluster', labelKey: 'learning.example.columns.cluster' },
      { key: 'result', labelKey: EXAMPLE_COLUMN_LABELS.result },
    ],
    rows: clusters.map((cluster, index) => [String(index + 1), cluster]),
  };
};

// VIC: the worked example walks the whole key schedule — every
// worksheet line from the four secrets down to the transposition keys,
// exactly as Kahn's article walks them. The Wikipedia example secrets.
const VIC_EXAMPLE_SECRETS = {
  phrase: 'Twas the night before Christmas',
  date: '13/9/1959',
  personalNumber: 6,
  keygroup: '72401',
};

const buildVicExample = (id: string): WorkedExample => {
  const keys = deriveVicKeys(VIC_EXAMPLE_SECRETS);
  const lines: Array<[string, string]> = [
    ['A', keys.A], ['B', keys.B], ['C', keys.C], ['D', keys.D],
    ['E1', keys.E1], ['E2', keys.E2], ['F1', keys.F1], ['F2', keys.F2],
    ['G', keys.G], ['H', keys.H], ['J', keys.J],
    ['K', keys.K], ['L', keys.L], ['M', keys.M], ['N', keys.N],
    ['P', keys.P], ['Q', keys.Q], ['R', keys.R], ['S', keys.S],
    ['a·b', `${keys.a} × ${keys.b}`],
  ];
  return {
    id,
    cipher: 'vic',
    input: 'ATTACKATDAWN. BY DAWN I MEAN 0500. NOT 0915 LIKE YOU DID LAST TIME.',
    key: vicKeyHandoff(VIC_EXAMPLE_SECRETS),
    alphabet: keys.S,
    mode: 'encrypt',
    columns: [
      { key: 'line', labelKey: 'learning.example.columns.worksheetLine' },
      { key: 'value', labelKey: 'learning.example.columns.worksheetValue' },
    ],
    rows: lines,
  };
};

const EXAMPLES: Record<string, WorkedExample> = {
  'vigenere-basic': buildVigenereExample('vigenere-basic', 'ATTACKATDAWN', 'LEMON'),
  'beaufort-basic': buildBeaufortExample('beaufort-basic', 'ATTACKATDAWN', 'LEMON'),
  'autokey-basic': buildAutokeyExample('autokey-basic', 'ATTACKATDAWN', 'QUEENLY'),
  'caesar-basic': buildCaesarExample('caesar-basic', 'MEETATNOON', 3),
  'alberti-basic': buildAlbertiExample('alberti-basic', 'SECRETNOTE', 3, 2),
  'affine-basic': buildAffineExample('affine-basic', 'SECRETMESSAGE', 3, 7),
  'atbash-basic': buildAtbashExample('atbash-basic', 'REVERSEME'),
  'keyword-basic': buildKeywordExample('keyword-basic', 'ATTACKATDAWN', 'KRYPTOS'),
  'columnar-basic': buildColumnarExample('columnar-basic', 'ATTACKATDAWN', 'SUN'),
  'railFence-basic': buildRailFenceExample('railFence-basic', 'ATTACKATDAWN', 3, 0),
  'morse-basic': buildMorseExample('morse-basic', 'SOS'),
  'pigpen-basic': buildPigpenExample('pigpen-basic', 'SOS'),
  'base64-basic': buildBase64Example('base64-basic', 'MEETATNOON'),
  'rot13-basic': buildRot13Example('rot13-basic', 'HELLOWORLD'),
  'playfair-basic': buildPlayfairExample('playfair-basic', 'HIDETHEGOLD', 'PLAYFAIREXAMPLE'),
  'adfgvx-basic': buildAdfgvxExample('adfgvx-basic', 'ATTACKATDAWN', 'NIGHT GERMAN'),
  'polybius-basic': buildPolybiusExample('polybius-basic', 'ATTACKATDAWN', ''),
  'polybius-keyed': buildPolybiusExample('polybius-keyed', 'ATTACKATDAWN', 'SPARTAN'),
  'nihilist-basic': buildNihilistExample('nihilist-basic', 'ATTACKATDAWN', '', 'RUSSIA'),
  'bifid-basic': buildBifidExample('bifid-basic', 'FLEEATONCE', 'DELASTELLE', 5),
  'enigma-basic': buildEnigmaExample('enigma-basic', 'AAAAA', 'AAA'),
  'saknussemm-basic': buildSaknussemmExample('saknussemm-basic', 'SNEFFELS', 3, 2),
  'vic-basic': buildVicExample('vic-basic'),
};

export const getExample = (id: string): WorkedExample | null => EXAMPLES[id] || null;
