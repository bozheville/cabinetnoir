# How the Bifid cipher works

## The idea in short

Bifid turns every letter into two numbers, its row and its column in a
{{term:polybius-square}}. Inside each {{term:block}} it writes all the
rows first and all the columns after, then reads that line again in
pairs. Each pair names a new letter in the same square.

## The recipe

1. **Build the square.** Write the keyword into a 5×5 grid, dropping
   repeated letters, then the rest of the alphabet. I and J share a
   cell. With `DELASTELLE` the rows are `DELAS TBCFG HIKMN OPQRU VWXYZ`.
2. **Cut the message into blocks.** The {{term:period}} is the block
   length. `FLEEATONCE` with period 5 gives `FLEEA` and `TONCE`. The
   last block may be shorter.
3. **Write the coordinates under each letter.** F sits in row 2,
   column 4. For `FLEEA` the rows are `2 1 1 1 1` and the columns are
   `4 3 2 2 4`.
4. **Read across.** Put the row line and the column line one after the
   other: `2111143224`. This is the {{term:fractionation}} step. Each
   letter is now split, and its two halves sit in different places.
5. **Regroup in pairs.** `21 11 14 32 24`. Each pair is a row and a
   column again, so it names a letter: `T D A I F`.
6. **Repeat for every block.** `TONCE` becomes `FIDSI`, so the
   ciphertext is `TDAIFFIDSI`.

## A worked example

{{example:bifid-basic}}

Each row is one plaintext letter. The second column is its own row
and column. The third column is the pair read across at the same
position, and the last column is the letter that pair names. In the
first block, F gives `24` but the first pair read across is `21`, the
rows of F and L together.

## How decryption works

Decryption runs the recipe backwards, one block at a time. Write each
ciphertext letter as its two numbers, in one line. Split the line in
half: the first half holds the rows, the second half the columns. Read
them down in pairs, and the plaintext letters come back.

{{try:bifid-basic}}

## Trifid: the same idea in a cube

The {{term:trifid}} uses a 3×3×3 cube of 27 symbols: the 26 letters and
`+`. Every letter gets three numbers, its layer, row and column, each
from 1 to 3. The block is written in three lines, read across and
regrouped in threes. Switch **Cipher** to Trifid in the tool to see the
cube.

## Why the period matters

One changed letter changes only its own block. `FLEEATONCE` and
`FLEDATONCE` differ in the fourth letter, and their ciphertexts
`TDAIFFIDSI` and `TDAIAFIDSI` differ in one place. Inside a block,
though, letters about half a block apart are made from the same
plaintext pair. That link is the weak spot the
[Bifid cracker](/encoder/bifid/cryptanalysis) uses.
