import React from 'react';
import styled from 'styled-components';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

import { alphabetCollection } from '../constants';
import { CrypterProps } from '../types';
import { useAtbash } from './useAtbash';
import { ATBASH_VARIANTS, isVariantSupported } from './atbash-crypt';
import { Cluster, Select, Stack, Toggle } from '@atoms';
import Tooltip from '@atoms/Tooltip';
import { ControlGroup } from '@organisms/ControlPanel';

const PaneStack = styled(Stack)`
  width: 100%;
  padding: 0 16px 16px;
`;

// Alphabets with letter cases; Hebrew has none.
const CASED_ALPHABETS = ['latin', 'german', 'french', 'russian', 'ukrainian', 'greek'];
const FINAL_FORM_ALPHABETS = ['hebrew'];

const Atbash: React.FC<CrypterProps> = ({
  input,
  onProcessingEnd,
  isDecryptMode,
  ...paneProps
}) => {
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const {
    alphabetKey,
    variant,
    keepCase,
    keepSpaces,
    finalForms,
    handleAphabetKeyChange,
    handleVariantChange,
    handleKeepSpacesChange,
    handleKeepCaseChange,
    handleFinalFormsChange,
  } = useAtbash({
    input,
    onProcessingEnd,
    isDecryptMode,
    locale,
  });

  return (
    <PaneStack {...paneProps}>
      <Cluster justify="center" gap={4} wrap>
        <ControlGroup>
          <Tooltip content={t('learning.tooltips.atbash.alphabet')}>
            <Select
              data-guide="alphabet-selector"
              aria-label={t('processing.atbash.settings.alphabet')}
              value={alphabetKey}
              onChange={handleAphabetKeyChange}
              options={alphabetCollection.map((item) => ({
                value: item.type,
                label: t(`alphabet.${item.type}`),
              }))}
            />
          </Tooltip>
        </ControlGroup>
        {alphabetKey === 'hebrew' && (
          <ControlGroup>
            <Tooltip content={t('learning.tooltips.atbash.variant')}>
              <Select
                data-guide="variant-selector"
                aria-label={t('processing.atbash.settings.variant')}
                value={variant}
                onChange={handleVariantChange}
                options={ATBASH_VARIANTS
                  .filter((item) => isVariantSupported(alphabetKey, item))
                  .map((item) => ({
                    value: item,
                    label: t(`processing.atbash.variants.${item}`),
                  }))}
              />
            </Tooltip>
          </ControlGroup>
        )}
        {FINAL_FORM_ALPHABETS.includes(alphabetKey) && (
          <ControlGroup>
            <Tooltip content={t('learning.tooltips.atbash.finalForms')}>
              <Toggle
                data-guide="final-forms"
                label={t('processing.atbash.settings.final_forms')}
                checked={finalForms}
                onChange={handleFinalFormsChange}
              />
            </Tooltip>
          </ControlGroup>
        )}
        {!isDecryptMode && (
          <>
            <ControlGroup>
              <Toggle
                data-guide="keep-spaces"
                label={t('processing.atbash.settings.keep_spaces')}
                checked={keepSpaces}
                onChange={handleKeepSpacesChange}
              />
            </ControlGroup>
            {CASED_ALPHABETS.includes(alphabetKey) && (
              <ControlGroup>
                <Toggle
                  data-guide="keep-case"
                  label={t('processing.atbash.settings.keep_case')}
                  checked={keepCase}
                  onChange={handleKeepCaseChange}
                />
              </ControlGroup>
            )}
          </>
        )}
      </Cluster>
    </PaneStack>
  );
};

Atbash.displayName = 'Atbash';

export default Atbash;
