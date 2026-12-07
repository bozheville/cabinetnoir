# About the Atbash cipher

Atbash mirrors the {{term:alphabet}}: A swaps with Z, B with Y, C with
X, and so on to the middle. It began as a Hebrew scribal cipher — the
name itself is built from the first, last, second and second-to-last
Hebrew letters — and appears in the Book of Jeremiah. There is no key,
so it is a fixed {{term:substitution}}, and running it twice gives the
original text back. That is why this page works as an Atbash cipher
encoder and decoder in one.

## How to use this tool

- Type or paste your text into {{control:message-input}}; the mirrored
  text appears in {{control:output}}.
- Choose which alphabet gets mirrored with {{control:alphabet-selector}}:
  Latin by default, or German, French, Russian or Ukrainian.
- Tick {{control:keep-spaces}} or {{control:keep-case}} to preserve
  word breaks and capitals. Digits, punctuation and letters outside the
  chosen alphabet are dropped.
- Encrypting and decrypting are the same operation; {{control:swap}}
  only changes the label. To decode, keep the alphabet the sender used.

## A quick example

`REVERSEME` becomes `IVEVIHVNV`. R is the 18th letter and lands on I,
the 9th from the end; E lands on V. Feed `IVEVIHVNV` back in and
`REVERSEME` returns.

## The Atbash mirror table

The table is the whole cipher. Find your letter in the first row; its
cipher partner sits underneath.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Questions

### Is Atbash encoding the same as decoding?

Yes. The mirror is its own inverse: run it on a message twice and the
original text comes back. One operation does both jobs.

### Does Atbash use a key?

No. An alphabet can be flipped in exactly one way, so the mapping is
fixed and public. The only setting is which alphabet the tool mirrors.

### What does "Atbash" mean?

The name spells out the method with Hebrew letters: aleph, tav, bet,
shin. Aleph and tav are the first and last letters of the alphabet, bet
and shin the second and second-to-last.

### How do I decode an Atbash message?

The same way you encode it. Paste the ciphertext into the tool and the
mirror returns the plaintext. Keep the sender's alphabet, or letters
land in the wrong places.

## Go further

With no key at all, "breaking" Atbash means recognising it: try the
mirror once, and either sense appears or it is something else.

- [How the Atbash cipher works](/encoder/atbash/learn), with the full
  mirror table
- [The history of Atbash](/encoder/atbash/history), from the Book of
  Jeremiah to puzzle books
- [Atbash practice challenges](/encoder/atbash/practice)
