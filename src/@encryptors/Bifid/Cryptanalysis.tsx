import { useTranslation } from 'next-i18next';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import styled from 'styled-components';

import { Button, Cluster, TextInput } from '@atoms';
import Tooltip from '@atoms/Tooltip';
import { CipherText, Minion } from '@typography';
import {
  CandidateCards,
  CrackerInput,
  CrackerSettings,
  CrackerWizardFrame,
  ShortTextWarning,
  SwapSquareGrid,
} from '@encryptors/shared/cracker';
import { expandSquare } from '@encryptors/shared/polybius';
import { keywordFromAlphabet } from '@encryptors/Keyword/keyword-crypt';
import { setKeyHandoff } from '@learning/keyHandoff';
import { usePendingExample } from '@learning/pendingExample';

import { cleanBifidText } from './bifid-crypt';
import { formatBifidKey } from './useBifid';
import { rankPeriods } from './analysis/period';
import {
  autoImprove,
  decryptWith,
  improveOnce,
  keyToSquare,
  randomSquare,
  scoreSquare,
  squareToKey,
} from './cracker/hillclimb';
import {
  DEFAULT_HINT_CONFIG,
  HINT_KEYS,
  PresetName,
  applyPreset,
} from './cracker/hintSettings';

// Below this many letters the square search often settles on a wrong
// square (practicalcryptography.com reports ~200 letters as reliable).
const MIN_LETTERS = 200;

// Pair coincidence of random pairs (1.0) and of English bigrams (≈10.6,
// measured on the app's Dickens sample): the ends of the 0-100 bar.
const RANDOM_PAIR_IC = 1;
const ENGLISH_PAIR_IC = 10.6;

const PaneRoot = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const WizardBox = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 12px;
  margin: 0 16px 16px;
  border: 1px solid ${({ theme }) => theme.paper.rule};
  border-radius: ${({ theme }) => theme.radius.metal};
`;

const Block = styled.div<{ $marginTop?: number }>`
  margin-top: ${({ $marginTop }) => ($marginTop ? `${$marginTop}px` : '0')};
`;

const Note = styled(Minion)`
  display: block;
  color: ${({ theme }) => theme.ink.creamMuted};
`;

const MonoText = styled(CipherText)`
  display: block;
  margin-top: 8px;
  color: ${({ theme }) => theme.ink.cream};
  word-break: break-all;
`;

const Row = styled(Cluster)`
  margin-top: 8px;
`;

const confidenceOf = (score: number): number => Math.round(Math.max(0, Math.min(1,
  (score - RANDOM_PAIR_IC) / (ENGLISH_PAIR_IC - RANDOM_PAIR_IC))) * 100);

// Bifid cracker on the Cryptanalysis tab. Step 1 ranks block lengths by
// how English-like the letter pairs they tie together look; the user
// picks one. Step 2 recovers the square: the user starts from a keyword
// guess or a random square, triggers improvement passes and swaps cells
// by hand while the preview turns readable. Step 3 hands "SQUARE/period"
// to the Tool tab.
const BifidCryptanalysis: React.FC<{
  input: string;
  onInputChange: (value: string) => void;
}> = ({ input, onInputChange }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [hintConfig, setHintConfig] = useState(DEFAULT_HINT_CONFIG);
  const [step, setStep] = useState(1);
  const [period, setPeriod] = useState<number | null>(null);
  const [keyword, setKeyword] = useState('');
  const [square, setSquare] = useState<string[] | null>(null);
  const [score, setScore] = useState(0);
  const [selectedCells, setSelectedCells] = useState<number[]>([]);
  const [exhausted, setExhausted] = useState(false);
  const [searching, setSearching] = useState(false);
  const runs = useRef(0);
  const hints = hintConfig.hints;

  const pendingExample = usePendingExample();
  const appliedExample = useRef(false);
  useEffect(() => {
    if (!pendingExample || appliedExample.current) {
      return;
    }
    appliedExample.current = true;
    if (pendingExample.hintPreset) {
      setHintConfig((current) => applyPreset(current, pendingExample.hintPreset as PresetName));
    }
  }, [pendingExample]);

  const ciphertext = useMemo(() => cleanBifidText(input), [input]);

  // A new ciphertext restarts the attack.
  useEffect(() => {
    setStep(1);
    setPeriod(null);
    setSquare(null);
    setSelectedCells([]);
    setExhausted(false);
  }, [ciphertext]);

  const ranked = useMemo(() => rankPeriods(ciphertext), [ciphertext]);
  // Without the ranking hint the cards come in plain numeric order and
  // carry no bar: the user compares the previews instead.
  const periodCards = useMemo(() => {
    const cards = ranked.map((candidate) => ({
      id: String(candidate.period),
      label: candidate.period === 0
        ? t('processing.bifid.settings.periodWhole')
        : t('processing.bifid.settings.periodValue', { count: candidate.period }),
      confidence: hints.periodRanking ? confidenceOf(candidate.score) : 0,
    }));
    if (hints.periodRanking) {
      return cards.slice(0, 8);
    }
    return [...cards].sort((a, b) => Number(a.id || 0) - Number(b.id || 0));
  }, [ranked, hints.periodRanking, t]);

  const plaintext = useMemo(
    () => (square && period !== null ? decryptWith(square, ciphertext, period) : ''),
    [square, ciphertext, period],
  );

  const setNewSquare = (next: string[]) => {
    if (period === null) {
      return;
    }
    setSquare(next);
    setScore(scoreSquare(next, ciphertext, period));
    setSelectedCells([]);
    setExhausted(false);
  };

  const choosePeriod = (id: string) => {
    setPeriod(Number(id));
    setSquare(null);
  };

  const startFromKeyword = () => {
    setNewSquare(keyword.trim() ? keyToSquare(keyword) : randomSquare());
  };

  const runImprove = () => {
    if (!square || period === null) {
      return;
    }
    const result = improveOnce(square, ciphertext, period);
    setSquare(result.square);
    setScore(result.score);
    setExhausted(!result.improved);
  };

  // The long search blocks for about a second: paint the "searching"
  // note first, then run it.
  const runSearch = () => {
    if (!square || period === null) {
      return;
    }
    setSearching(true);
    window.setTimeout(() => {
      runs.current += 1;
      const result = autoImprove(square, ciphertext, period, {
        seed: Date.now() + runs.current,
      });
      setSquare(result.square);
      setScore(result.score);
      setExhausted(false);
      setSearching(false);
    }, 30);
  };

  const selectCell = (index: number) => {
    if (!square) {
      return;
    }
    if (selectedCells.length === 0) {
      setSelectedCells([index]);
      return;
    }
    const [first] = selectedCells;
    if (first === index) {
      setSelectedCells([]);
      return;
    }
    const next = [...square];
    [next[first], next[index]] = [next[index], next[first]];
    setNewSquare(next);
  };

  const keywordGuess = useMemo(
    () => (square ? keywordFromAlphabet(expandSquare(squareToKey(square))) : null),
    [square],
  );

  const handleUseKey = () => {
    if (!square || period === null) {
      return;
    }
    setKeyHandoff({
      cipher: 'bifid',
      input,
      keys: [formatBifidKey(squareToKey(square), period, 'bifid')],
    });
    router.push('/encoder/bifid/reverse?usedKey=1');
  };

  const handleSkip = () => {
    router.push('/encoder/bifid/direct');
  };

  const stepNames = [
    t('processing.bifid.cracker.wizard.steps.period'),
    t('processing.bifid.cracker.wizard.steps.square'),
    t('processing.bifid.cracker.wizard.steps.done'),
  ];

  const periodName = period === 0
    ? t('processing.bifid.settings.periodWhole')
    : t('processing.bifid.settings.periodValue', { count: period ?? 0 });

  return (
    <PaneRoot>
      <CrackerInput value={input} onChange={onInputChange} />
      <WizardBox>
        <CrackerSettings
          config={hintConfig}
          onChange={setHintConfig}
          keys={HINT_KEYS}
          i18nScope="processing.bifid.cracker"
        />
        <CrackerWizardFrame
          steps={stepNames}
          step={step}
          onBack={() => setStep(step - 1)}
          onNext={() => setStep(step + 1)}
          canGoNext={step === 1 ? period !== null : !!square}
          useLabel={t('processing.cracker.wizard.useKey')}
          onUse={handleUseKey}
          useDisabled={!square || period === null}
          onSkip={handleSkip}
          message={ciphertext && (
            <ShortTextWarning
              letters={ciphertext}
              minLetters={MIN_LETTERS}
              warningKey="processing.bifid.cracker.wizard.shortText"
            />
          )}
        >
          {step === 1 && (
            <Block $marginTop={12}>
              <Note>{t('processing.bifid.cracker.wizard.period.hint')}</Note>
              {periodCards.length === 0 ? (
                <Note>{t('processing.bifid.cracker.wizard.period.tooShort')}</Note>
              ) : (
                <CandidateCards
                  items={periodCards}
                  selectedId={period !== null ? String(period) : null}
                  onSelect={choosePeriod}
                  matchLabel={hints.periodRanking ? t('processing.cracker.wizard.match') : ''}
                  tooltip={t('processing.bifid.cracker.tooltips.periodCards')}
                  dataGuide="cracker-period"
                />
              )}
            </Block>
          )}

          {step === 2 && period !== null && (
            <Block $marginTop={12}>
              <Note>{t('processing.bifid.cracker.wizard.square.hint', { period: periodName })}</Note>
              <Row gap={2} wrap>
                <Tooltip content={t('processing.bifid.cracker.tooltips.startKeyword')}>
                  <TextInput
                    data-guide="start-keyword"
                    mono
                    width="200px"
                    placeholder={t('processing.bifid.cracker.wizard.square.keywordPlaceholder')}
                    value={keyword}
                    onChange={(event) => setKeyword(event.target.value)}
                  />
                </Tooltip>
                <Button variant="secondary" onClick={startFromKeyword}>
                  {keyword.trim()
                    ? t('processing.bifid.cracker.wizard.square.startKeyword')
                    : t('processing.bifid.cracker.wizard.square.startRandom')}
                </Button>
              </Row>
              {square && (
                <>
                  <Row gap={2} wrap>
                    <Tooltip content={t('processing.bifid.cracker.tooltips.search')}>
                      <Button
                        variant="primary"
                        data-guide="search-square"
                        disabled={searching}
                        onClick={runSearch}
                      >
                        {t('processing.bifid.cracker.wizard.square.search')}
                      </Button>
                    </Tooltip>
                    <Tooltip content={t('processing.bifid.cracker.tooltips.improve')}>
                      <Button variant="secondary" disabled={searching} onClick={runImprove}>
                        {t('processing.bifid.cracker.wizard.square.improve')}
                      </Button>
                    </Tooltip>
                  </Row>
                  {searching && <Note>{t('processing.bifid.cracker.wizard.square.searching')}</Note>}
                  {hints.matchScore && (
                    <Note>{t('processing.bifid.cracker.wizard.square.score', { score })}</Note>
                  )}
                  {exhausted && <Note>{t('processing.bifid.cracker.wizard.square.noImprovement')}</Note>}
                  <SwapSquareGrid
                    square={square}
                    selected={selectedCells}
                    onSelect={selectCell}
                    swapHint={t('processing.bifid.cracker.wizard.square.swapHint')}
                  />
                  {hints.livePreview && (
                    <Block $marginTop={12}>
                      <Note>{t('processing.cracker.wizard.previewTitle')}</Note>
                      <MonoText>{plaintext.slice(0, 200)}</MonoText>
                    </Block>
                  )}
                </>
              )}
            </Block>
          )}

          {step === 3 && square && period !== null && (
            <Block $marginTop={12}>
              <Note>{t('processing.bifid.cracker.wizard.done.keyLabel', { period: periodName })}</Note>
              <MonoText>{squareToKey(square)}</MonoText>
              {keywordGuess && (
                <Note>{t('processing.bifid.cracker.wizard.done.keyword', { keyword: keywordGuess })}</Note>
              )}
              <MonoText>{plaintext.slice(0, 200)}</MonoText>
            </Block>
          )}
        </CrackerWizardFrame>
      </WizardBox>
    </PaneRoot>
  );
};

BifidCryptanalysis.displayName = 'BifidCryptanalysis';

export default BifidCryptanalysis;
