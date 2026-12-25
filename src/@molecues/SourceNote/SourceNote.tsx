import React from 'react';
import { useTranslation } from 'next-i18next';
import styled from 'styled-components';

const Aside = styled.aside`
  margin: 16px 0;
  padding: 8px 12px;
  background: ${({ theme }) => theme.paper.parchment};
  border: 1px solid ${({ theme }) => theme.paper.rule};
  border-inline-start: 3px solid ${({ theme }) => theme.metal.brass.base};
  border-radius: 2px;
  font-size: 14px;
  color: ${({ theme }) => theme.ink.secondary};
  scroll-margin-top: 80px;

  strong {
    color: ${({ theme }) => theme.ink.primary};
  }

  p {
    margin: 4px 0;
  }
`;

const Mark = styled.sup`
  a {
    text-decoration: none;
    padding: 0 2px;
  }
`;

const MARKER = '†';

const useNote = (id: string) => {
  const { t } = useTranslation('common');
  const title = t(`learning.notes.${id}.title`);
  if (title.startsWith('learning.notes.')) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[markdown] unknown note id: ${id}`);
    }
    return null;
  }
  return { title, text: t(`learning.notes.${id}.text`), label: t(`learning.notes.${id}.label`) };
};

// A caveat box ({{note:<id>}}): statements flagged with {{flag:<id>}}
// rest on tradition or interpretation, not on documentary proof.
export const SourceNote: React.FC<{ id: string }> = ({ id }) => {
  const note = useNote(id);
  if (!note) return null;
  return (
    <Aside id={`note-${id}`} role="note">
      <p>
        <strong>{MARKER} {note.title}</strong>
      </p>
      <p>{note.text}</p>
    </Aside>
  );
};

export const SourceFlag: React.FC<{ id: string }> = ({ id }) => {
  const note = useNote(id);
  if (!note) return null;
  return (
    <Mark>
      <a href={`#note-${id}`} aria-label={note.label} title={note.label}>
        {MARKER}
      </a>
    </Mark>
  );
};
