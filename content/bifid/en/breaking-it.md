# Breaking the Bifid cipher

Bifid has a weak spot, and it sits inside every block. Two ciphertext
letters about half a block apart are built from the same pair of
plaintext letters. So those letter pairs follow English letter pairs,
just in disguise. That gives away the period, and the square follows
by trial and error. The wizard on the Cryptanalysis tab walks this
attack in three steps.

{{challenge:bifid-demo}}

## The weakness: letter pairs half a block apart

Take a block of 10 letters. Ciphertext letter 1 is made from the rows
of plaintext letters 1 and 2. Ciphertext letter 6 is made from their
columns. So the pair (1, 6) stands for the plaintext pair (1, 2), and
the same holds for (2, 7), (3, 8) and so on.

Common English pairs such as TH or HE therefore turn into common
ciphertext pairs at that distance. At the wrong distance, the pairs
look random. With an odd period the halves are shifted by one letter,
so the signal is weaker and needs more text.

## The wizard, step by step

1. **Period.** The wizard collects the letter pairs that each block
   length would tie together and measures how uneven they are. Each
   card is one period. On Easy the cards are ranked, best first, with a
   bar for each score. On Medium and Hard they come in plain order
   without bars. Pick one, and if the square search goes nowhere, come
   back and try another.
2. **Square.** Now only the 25 cells are missing. Type a keyword if
   you have a guess, or start from a random square. Then press
   **Search for a better square**. It runs about a quarter of a second
   of random swaps, keeping changes that make the preview read more
   like English. **Improve one step** tries all 300 swaps of two cells
   and keeps the best. You can also click two cells to swap them by
   hand.
3. **Done.** When the preview reads as English, the recovered square
   travels to the Tool tab with **Use this result**. If the square
   starts with a keyword, the wizard names it.

**Skip analysis** leaves the wizard at any step. Nothing is changed
until you use the result.

## How much text you need

The search needs around 200 letters to settle on the right square. On
shorter texts it often stops on a square that reads almost, but not
quite, like English. The wizard warns you when the text is under 200
letters. Puzzles of the American Cryptogram Association run 125 to 150
letters and are meant to be hard.

If the preview is half readable, press the search button again. Each
run starts from the current square, so good guesses are kept.

## Whole-message blocks

With **Whole message** as the period, the text is one long block.
There is still a pair signal, at half the message length, but it
covers each plaintext pair only once. In practice the search almost
never finds the square from that alone. Real Bifid users chose short
periods, and short periods are what the wizard is built for.

## Why there is no Trifid cracker

The {{term:trifid}} splits each letter into three numbers, not two. A
ciphertext letter mixes thirds of three plaintext letters, so no single
distance links it to one English pair. The cube also has 27 cells
instead of 25, and the number of possible cubes is far larger. That is
why the wizard handles Bifid only.

## In short

Bifid hides letter frequencies well, but its blocks keep English pairs
at a fixed distance. Find that distance, and the square falls to a
patient search.
