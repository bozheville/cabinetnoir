// Bifid cracker hint keys + presets; the generic mechanics live in the
// shared cracker shell. Easy ranks the period cards and shows the
// English-likeness meter; medium keeps the meter but lists periods in
// plain order; hard keeps only the live preview: the user judges the
// period and the square by reading.
import { defineHints } from '@encryptors/shared/cracker/hintSettings';

export type { HintConfig, PresetName, Preset } from '@encryptors/shared/cracker/hintSettings';
export { applyPreset, toggleHint } from '@encryptors/shared/cracker/hintSettings';

const defined = defineHints({
  keys: ['periodRanking', 'matchScore', 'livePreview'],
  mediumWithout: ['periodRanking'],
  hardWith: ['livePreview'],
});

export const HINT_KEYS = defined.HINT_KEYS;
export const PRESETS = defined.PRESETS;
export const DEFAULT_HINT_CONFIG = defined.DEFAULT_HINT_CONFIG;
