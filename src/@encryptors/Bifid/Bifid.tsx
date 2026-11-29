import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import styled from 'styled-components';

import { CrypterProps } from '../types';
import Tooltip from '@atoms/Tooltip';
import { Cluster, Paper, Segmented, Select, Stack, TextInput } from '@atoms';
import { ControlGroup } from '@organisms/ControlPanel';
import { Minion } from '@typography';
import PolybiusSquare from '../shared/polybius/PolybiusSquare';
import { usePendingExample } from '@learning/pendingExample';
import { getKeyHandoff } from '@learning/keyHandoff';
import type { BifidMode } from './bifid-crypt';
import TrifidCube from './TrifidCube';
import { PERIOD_OPTIONS, WORKINGS_LETTERS, useBifid } from './useBifid';

const PaneStack = styled(Stack)`
  width: 100%;
  padding: 0 16px 16px;
`;

const GridBlock = styled.div`
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Hint = styled(Minion)`
  color: ${({ theme }) => theme.ink.creamMuted};
  margin-top: 6px;
  text-align: center;
`;

// The workings table: one column per letter of the first block. The
// coordinate rows sit under the plain letters; the re-read groups and
// the cipher letters follow.
const Workings = styled(Paper)`
  margin-top: 12px;
  padding: 8px 12px;
  box-shadow: none;
  overflow-x: auto;
  max-width: 100%;
`;

const WorkingsTable = styled.table`
  border-collapse: collapse;
  margin: 0 auto;
  font-family: ${({ theme }) => theme.type.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.ink.primary};

  th {
    font-family: ${({ theme }) => theme.type.body};
    font-weight: 400;
    font-size: 11px;
    text-align: right;
    padding-right: 8px;
    color: ${({ theme }) => theme.ink.secondary};
    white-space: nowrap;
  }

  td {
    min-width: 18px;
    padding: 2px 3px;
    text-align: center;
  }

  tr.strong td {
    font-weight: 700;
  }

  tr.divider td,
  tr.divider th {
    border-top: 1px solid ${({ theme }) => theme.paper.rule};
  }
`;

// The Bifid tool: square keyword, period and the Bifid/Trifid switch,
// the live square (or cube), and the first block worked out under it.
// The cracker hands over "SQUARE/period".
const Bifid: React.FC<CrypterProps> = ({
  input,
  onProcessingEnd,
  isDecryptMode,
  ...paneProps
}) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const {
    key,
    period,
    mode,
    grid,
    workings,
    blockTooLong,
    handleKeyChange,
    handlePeriodChange,
    handleModeChange,
    applyHandoffKey,
  } = useBifid({ input, onProcessingEnd, isDecryptMode });

  // "Try it in the tool": the example's key is "KEYWORD/period".
  const pendingExample = usePendingExample();
  const appliedExample = useRef(false);
  useEffect(() => {
    if (!pendingExample || appliedExample.current) {
      return;
    }
    appliedExample.current = true;
    if (pendingExample.key !== undefined) {
      applyHandoffKey(pendingExample.key);
    }
  }, [pendingExample]);

  // "Use this result" on the Cryptanalysis tab.
  useEffect(() => {
    if (router.query.usedKey !== '1') {
      return;
    }
    const handoff = getKeyHandoff();
    if (handoff?.cipher === 'bifid' && handoff.keys[0]) {
      applyHandoffKey(handoff.keys[0]);
    }
  }, [router.query.usedKey]);

  const rowLabel = (index: number) => (mode === 'trifid'
    ? t(`processing.bifid.workings.trifidRows.${index}`)
    : t(`processing.bifid.workings.bifidRows.${index}`));

  return (
    <PaneStack {...paneProps}>
      <Cluster justify="center" gap={4} wrap>
        <ControlGroup>
          <Tooltip content={t('learning.tooltips.bifid.mode')}>
            <div data-guide="mode-switch">
              <Segmented<BifidMode>
                size="sm"
                aria-label={t('processing.bifid.modeLabel')}
                options={[
                  { value: 'bifid', label: t('processing.bifid.modes.bifid') },
                  { value: 'trifid', label: t('processing.bifid.modes.trifid') },
                ]}
                value={mode}
                onChange={handleModeChange}
              />
            </div>
          </Tooltip>
        </ControlGroup>
        <ControlGroup>
          <Tooltip content={t('learning.tooltips.bifid.key')}>
            <TextInput
              data-guide="key-input"
              label={t('processing.bifid.keyLabel')}
              mono
              width="160px"
              placeholder={t('processing.bifid.settings.key_placeholder')}
              value={key}
              onChange={handleKeyChange}
            />
          </Tooltip>
        </ControlGroup>
        <ControlGroup>
          <Tooltip content={t('learning.tooltips.bifid.period')}>
            <Select
              data-guide="period-picker"
              aria-label={t('processing.bifid.periodLabel')}
              width="150px"
              value={String(period)}
              onChange={(event) => handlePeriodChange(Number(event.target.value))}
              options={PERIOD_OPTIONS.map((value) => ({
                value: String(value),
                label: value === 0
                  ? t('processing.bifid.settings.periodWhole')
                  : t('processing.bifid.settings.periodValue', { count: value }),
              }))}
            />
          </Tooltip>
        </ControlGroup>
      </Cluster>
      <GridBlock data-guide="bifid-square">
        {mode === 'trifid' ? (
          <TrifidCube
            cube={grid}
            layerLabel={(layer) => t('processing.bifid.settings.layer', { layer })}
          />
        ) : (
          <PolybiusSquare square={grid} />
        )}
        <Hint>
          {mode === 'trifid'
            ? t('processing.bifid.settings.cubeHint')
            : t('processing.bifid.settings.squareHint')}
        </Hint>
      </GridBlock>
      {workings && (
        <Workings data-guide="bifid-workings">
          <WorkingsTable>
            <tbody>
              <tr className="strong">
                <th scope="row">{t('processing.bifid.workings.plain')}</th>
                {workings.letters.map((letter, index) => <td key={index}>{letter}</td>)}
              </tr>
              {workings.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <th scope="row">{rowLabel(rowIndex)}</th>
                  {row.map((value, index) => <td key={index}>{value}</td>)}
                </tr>
              ))}
              <tr className="divider">
                <th scope="row">{t('processing.bifid.workings.regrouped')}</th>
                {workings.groups.map((group, index) => <td key={index}>{group.join('')}</td>)}
              </tr>
              <tr className="strong">
                <th scope="row">{t('processing.bifid.workings.cipher')}</th>
                {workings.output.map((letter, index) => <td key={index}>{letter}</td>)}
              </tr>
            </tbody>
          </WorkingsTable>
          <Hint>{t('processing.bifid.workings.hint')}</Hint>
        </Workings>
      )}
      {!workings && blockTooLong && (
        <Hint>{t('processing.bifid.workings.tooLong', { count: WORKINGS_LETTERS })}</Hint>
      )}
    </PaneStack>
  );
};

Bifid.displayName = 'Bifid';

export default Bifid;
