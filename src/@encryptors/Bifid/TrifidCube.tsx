import React from 'react';
import styled from 'styled-components';

import { Minion } from '@typography';

// The Trifid cube as three 3×3 layers side by side, in the same type-tray
// look as the shared Polybius square. Each layer is labelled with its
// number; rows and columns run 1–3.

const Layers = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
`;

const Layer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const LayerLabel = styled(Minion)`
  color: ${({ theme }) => theme.ink.creamMuted};
`;

const Grid = styled.div`
  display: inline-grid;
  grid-template-columns: repeat(4, 26px);
  gap: 2px;
  font-family: ${({ theme }) => theme.type.mono};
`;

const LabelCell = styled.div`
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: ${({ theme }) => theme.ink.creamMuted};
`;

const Cell = styled.div`
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  border: 1px solid ${({ theme }) => theme.paper.rule};
  background: ${({ theme }) => theme.paper.ivory};
  color: ${({ theme }) => theme.ink.primary};
  border-radius: 3px;
`;

interface TrifidCubeProps {
  // The 27 symbols, layer by layer, row by row.
  cube: string;
  // Translated "Layer {{layer}}" template.
  layerLabel: (layer: number) => string;
  dataGuide?: string;
}

const TrifidCube: React.FC<TrifidCubeProps> = ({ cube, layerLabel, dataGuide }) => (
  <Layers data-guide={dataGuide}>
    {[0, 1, 2].map((layer) => (
      <Layer key={layer}>
        <LayerLabel>{layerLabel(layer + 1)}</LayerLabel>
        <Grid>
          <LabelCell />
          {[1, 2, 3].map((column) => <LabelCell key={column}>{column}</LabelCell>)}
          {[0, 1, 2].map((row) => (
            <React.Fragment key={row}>
              <LabelCell>{row + 1}</LabelCell>
              {[0, 1, 2].map((column) => (
                <Cell key={column}>{cube[layer * 9 + row * 3 + column]}</Cell>
              ))}
            </React.Fragment>
          ))}
        </Grid>
      </Layer>
    ))}
  </Layers>
);

TrifidCube.displayName = 'TrifidCube';

export default TrifidCube;
