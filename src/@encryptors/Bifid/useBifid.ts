import { useEffect, useMemo, useState } from 'react';

import {
  BifidMode,
  bifidDecrypt,
  bifidEncrypt,
  blockRows,
  blocksOf,
  cleanBifidText,
  indexOfCoordinates,
  resolveGrid,
} from './bifid-crypt';

export const PERIOD_OPTIONS = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

// Longest block the workings panel draws (it stays readable on a phone).
export const WORKINGS_LETTERS = 15;

export interface BifidWorkings {
  letters: string[];
  rows: number[][];
  groups: number[][];
  output: string[];
}

// The tool and example key format: "KEYWORD/period[/trifid]". A bare
// 25- or 27-symbol square (the cracker hand-off) is accepted as well.
export const parseBifidKey = (value: string): {
  key: string;
  period: number;
  mode: BifidMode;
} => {
  const [key = '', periodPart = '0', modePart = ''] = value.trim().split('/');
  const period = Number.parseInt(periodPart, 10);
  return {
    key: key.trim(),
    period: Number.isFinite(period) && period > 1 ? period : 0,
    mode: modePart.trim().toLowerCase() === 'trifid' ? 'trifid' : 'bifid',
  };
};

export const formatBifidKey = (key: string, period: number, mode: BifidMode): string =>
  `${key}/${period}${mode === 'trifid' ? '/trifid' : ''}`;

// The Bifid tool's state: the square keyword, the period, the
// Bifid/Trifid switch, and (from the cracker hand-off) a full square
// that overrides the keyword.
export const useBifid = ({ input, onProcessingEnd, isDecryptMode }) => {
  const [key, setKey] = useState('');
  const [period, setPeriod] = useState(5);
  const [mode, setMode] = useState<BifidMode>('bifid');
  const [customSquare, setCustomSquare] = useState<string | null>(null);

  const grid = useMemo(
    () => resolveGrid({ input: '', key, mode, square: customSquare ?? undefined }),
    [key, mode, customSquare],
  );

  const output = useMemo(
    () => (isDecryptMode
      ? bifidDecrypt({ input, square: grid, period, mode })
      : bifidEncrypt({ input, square: grid, period, mode })),
    [input, grid, period, mode, isDecryptMode],
  );

  useEffect(() => {
    onProcessingEnd({ output });
  }, [output]);

  // The first block, worked out: plain letters, their coordinate rows,
  // the stream re-read in groups, and the cipher letters. Encrypt and
  // decrypt show the same picture (decrypt works it from the recovered
  // plaintext). A block longer than the panel is not drawn: a cut block
  // would re-pair differently from the real one.
  const workings = useMemo<BifidWorkings | null>(() => {
    const plain = isDecryptMode
      ? output
      : cleanBifidText(input, mode).split('').filter((letter) => grid.includes(letter)).join('');
    const block = blocksOf(plain, period)[0] ?? '';
    if (!block || block.length > WORKINGS_LETTERS) {
      return null;
    }
    const rows = blockRows(block, grid, mode);
    const stream = rows.flat();
    const groups: number[][] = [];
    for (let i = 0; i < stream.length; i += rows.length) {
      groups.push(stream.slice(i, i + rows.length));
    }
    return {
      letters: block.split(''),
      rows,
      groups,
      output: groups.map((coords) => grid[indexOfCoordinates(coords, mode)]),
    };
  }, [input, output, grid, period, mode, isDecryptMode]);

  // True when there is text but its first block is too long to draw.
  const blockTooLong = useMemo(() => {
    const plain = isDecryptMode ? output : cleanBifidText(input, mode);
    const block = blocksOf(plain, period)[0] ?? '';
    return block.length > WORKINGS_LETTERS;
  }, [input, output, period, mode, isDecryptMode]);

  return {
    key,
    period,
    mode,
    grid,
    workings,
    blockTooLong,
    handleKeyChange: (event) => {
      setKey(event.target.value);
      setCustomSquare(null);
    },
    handlePeriodChange: (value: number) => setPeriod(value),
    handleModeChange: (value: BifidMode) => {
      setMode(value);
      setCustomSquare(null);
    },
    applyHandoffKey: (value: string) => {
      const parsed = parseBifidKey(value);
      const cleaned = parsed.key.toUpperCase().replace(/[^A-Z+]/g, '');
      const expected = parsed.mode === 'trifid' ? 27 : 25;
      setMode(parsed.mode);
      setPeriod(parsed.period);
      if (cleaned.length === expected && new Set(cleaned).size === expected) {
        setCustomSquare(cleaned);
        setKey('');
      } else {
        setCustomSquare(null);
        setKey(parsed.key);
      }
    },
  };
};
