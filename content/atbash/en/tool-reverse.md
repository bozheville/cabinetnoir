# How to decrypt the Atbash cipher

To decrypt Atbash you need no key, only the alphabet the sender
mirrored. Decryption mirrors the text again: Z goes back to A, Y to B.
The one setting that can go wrong is the alphabet. Mirror with the
wrong one and the letters land in the wrong places.

## Using the decrypt tool

- Paste the ciphertext into {{control:message-input}}; the plaintext
  appears in {{control:output}}.
- Choose the sender's alphabet in {{control:alphabet-selector}}. The
  French alphabet here is plain A–Z, so it decrypts exactly like
  Latin. Hebrew and Greek are there too; with Hebrew,
  {{control:variant-selector}} switches to Albam or Atbah.
- The decrypt side has no space or case toggles. Spaces and capitals
  always stay; digits, punctuation and letters outside the alphabet
  are dropped.
- {{control:swap}} switches to encrypting, which is the same mirror.
  Only the label changes.

## A quick example

`IVEVIHVNV` gives `REVERSEME`. I is the 9th letter and lands on R, the
9th from the end; V lands on E. Written with spaces and capitals,
`Ivevihv nv!` gives `Reverse me`, without the exclamation mark.

The wrong alphabet shows how much the setting matters. With the German
alphabet, which has 30 letters, `IVEVIHVNV` gives `QCUCQRCMC`. With
the Russian, Ukrainian, Hebrew or Greek alphabet the output is empty,
because no Latin letter survives. The same holds the other way: Hebrew
ciphertext under the Latin alphabet gives nothing.

## Decrypting Hebrew Atbash

Pick Hebrew in {{control:alphabet-selector}} and paste ששך. The tool
gives בבל, Babel. That is how Rashi explains Sheshach in Jeremiah
25:26, and the Aramaic Targum translates the name as Babel. Final
letters and niqqud are folded before the mirror, so ך reads as כ and lands on ל. {{control:final-forms}}
decides whether word-final letters in the plaintext come out as ך ם ן
ף ץ.

Try לב קמי from Jeremiah 51:1: it decrypts to כש דים, Kasdim, the
Chaldeans. The story of these verses, the Talmud and the sister
ciphers Albam and Atbah is on the
[Atbash cipher encoder page](/encoder/atbash/direct).

## The Atbash mirror table

The mirror is the whole cipher. Find the ciphertext letter in the
second row; its plaintext partner sits above.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Not sure it is Atbash?

- [How the Atbash cipher works and why it is broken at once](/encoder/atbash/learn),
  with the full mirror table
- [Identify an unknown cipher](/identify) if the mirror gives no sense;
  it tests Atbash, Caesar shifts and more
- [The history of Atbash](/encoder/atbash/history), from the Book of
  Jeremiah to puzzle books
- [Atbash practice challenges](/encoder/atbash/practice) to decrypt
