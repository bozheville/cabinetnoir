// Type tokens. Faces are self-hosted; scale follows 02-typography.md.
// Display face candidates need Cyrillic + French verification before swap.
// Frank Ruhl Libre covers Hebrew only (unicode-range in pages/_app.tsx):
// Roboto has no Hebrew glyphs, so Hebrew letters fall through to it, and
// only pages that show Hebrew text download it.
export const type = {
  display: "'Roboto', 'Frank Ruhl Libre', Georgia, serif",
  engraved: "'Roboto', 'Frank Ruhl Libre', 'Arial Narrow', sans-serif",
  body: "'Roboto-Slab', 'Frank Ruhl Libre', Georgia, serif",
  mono: "'IBM Plex Mono', 'PT Mono', 'Courier New', 'Frank Ruhl Libre', monospace",
} as const;

export default type;
