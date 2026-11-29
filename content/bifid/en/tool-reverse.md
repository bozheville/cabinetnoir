# How to decrypt the Bifid cipher

To decrypt a Bifid message you need two things: the square and the
period. The tool writes each ciphertext letter as its row and column,
lays the numbers out in a line, and splits that line back in half. The
top half gives the rows, the bottom half the columns. A wrong square or
a wrong period gives a string of wrong letters.

## Using the decrypt tool

- Paste the ciphertext into {{control:message-input}}. The plaintext
  appears in {{control:output}}.
- Set **Cipher** to Bifid or Trifid, as the sender did.
- Type the sender's **Keyword**, or leave it empty for the plain
  square.
- Pick the same **Period**. Every block is undone on its own, so the
  block length must match exactly.
- The workings table shows the first block backwards: the letters
  become numbers, and the numbers are read down instead of across.
- J was read as I before encryption, so it comes back as I. Spaces and
  punctuation do not come back.
- To encrypt a reply, switch back with {{control:swap}}.

## A quick example

Paste `TDAIFFIDSI` with the keyword `DELASTELLE` and period 5. The
tool gives `FLEEATONCE`. The first block, `TDAIF`, becomes the numbers
`21 11 14 32 24`. The first five digits, `21111`, are the rows of F, L,
E, E and A.

A wrong period breaks the blocks. With period 4 the same text gives
`TALECPTOLW`, and nothing in it reads as English. A wrong keyword does
the same: `CASTLE` gives `AQBITDOKDB`.

## No key?

- [Break a Bifid cipher without the key](/encoder/bifid/cryptanalysis):
  the wizard finds the period from letter pairs, then searches for the
  square
- [Breaking the Bifid cipher](/encoder/bifid/learn#breaking-it): why
  the period gives the cipher away
- [How the Bifid cipher works](/encoder/bifid/learn), block by block
- [Bifid cipher challenges](/encoder/bifid/practice) to decrypt
- [Identify an unknown cipher](/identify) if you are not sure the text
  is Bifid
