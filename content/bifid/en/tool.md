# About the Bifid cipher

The Bifid cipher is a French hand cipher, first published by Félix
Delastelle in 1895. It writes every letter as its row and column in a
{{term:polybius-square}}, then mixes those numbers inside short blocks.
Each ciphertext letter ends up made of halves of two plaintext letters.
That step is called {{term:fractionation}}, and it hides the usual
letter frequencies.

## How to use this tool

- Type or paste your text into {{control:message-input}}. The
  ciphertext appears in {{control:output}}.
- The **Cipher** switch picks Bifid, with its 5×5 square, or the
  {{term:trifid}}, with a 3×3×3 cube.
- **Keyword** is optional. Its letters fill the first cells, and the
  rest of the alphabet follows. Leave it empty for the plain square.
- **Period** sets the length of each {{term:block}}, from 2 to 15
  letters. **Whole message** makes the entire text one block. The
  default is 5.
- The square or cube under the controls shows the grid the tool uses.
  In Bifid, I and J share one cell, so J comes back as I.
- When the first block has 15 letters or fewer, a table shows its
  workings: the row and column of each letter, the numbers read across,
  and the new letters.
- Only letters are encrypted. Spaces, digits and punctuation are
  dropped. Trifid also keeps the `+` symbol, its 27th cell.
- Press {{control:swap}} to decrypt with the same keyword and period.

## A quick example

Take `FLEE AT ONCE`, the keyword `DELASTELLE` and period 5. The
square starts `DELAS TBCFG`, so F sits in row 2, column 4. The
ciphertext is `TDAIFFIDSI`.

With **Whole message** instead of period 5, the same text gives
`TDEQTQBOSI`. The period is part of the key.

## Go further

- [How the Bifid cipher works](/encoder/bifid/learn), with a worked
  example, block by block
- [Bifid cipher: step-by-step guides](/encoder/bifid/learn#guides) for
  your first message and the Trifid cube
- [Break a Bifid cipher without the key](/encoder/bifid/cryptanalysis):
  find the period, then the square
- [History of the Bifid cipher](/encoder/bifid/history): the
  Saint-Malo warehouseman and his book
- [Bifid cipher challenges](/encoder/bifid/practice) to solve yourself
