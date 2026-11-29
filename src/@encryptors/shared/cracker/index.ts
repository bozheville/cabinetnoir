// Shared cracker UI shell.
//
// The wizard frame, settings pane, frequency chart and friends every
// cipher's cracker composes from. Cipher-specific pieces (step
// definitions, cipher math panels) stay next to the cipher; nothing here
// knows about a particular cipher.
export { default as CrackerSettings } from './CrackerSettings';
export { default as CrackerWizardFrame } from './CrackerWizardFrame';
export { default as CrackerInput } from './CrackerInput';
export { default as CandidateCards } from './CandidateCards';
export { default as FrequencyChart } from './FrequencyChart';
export { default as CipherText, HIGHLIGHT_COLORS } from './CipherText';
export { default as ShortTextWarning, MIN_RELIABLE_LETTERS } from './ShortTextWarning';
export { default as AssignmentBoard } from './AssignmentBoard';
export { default as PartialStream } from './PartialStream';
export { default as CombinationStrip } from './CombinationStrip';
export { default as SwapSquareGrid } from './SwapSquareGrid';
export { useAssignmentHistory } from './useAssignmentHistory';
export { defineHints, applyPreset, toggleHint } from './hintSettings';
export {
  sliceTransform,
  VIGENERE_TRANSFORM,
  BEAUFORT_TRANSFORM,
  VARIANT_BEAUFORT_TRANSFORM,
} from '@encryptors/shared/analysis/sliceTransform';
export type { SliceTransform, SliceCipher } from '@encryptors/shared/analysis/sliceTransform';
export { CrackerScopeProvider, useCrackerScope, useCrackerKey } from './CrackerScopeContext';
export type {
  HintConfig,
  Preset,
  PresetName,
} from './hintSettings';
