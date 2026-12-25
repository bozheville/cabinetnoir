# About the Atbash cipher

Atbash mirrors the {{term:alphabet}}: A swaps with Z, B with Y, C with
X, and so on to the middle. It began as a Hebrew scribal cipher — the
name itself is built from the first, last, second and second-to-last
Hebrew letters — and appears in the Book of Jeremiah and the Talmud.
There is no key, so it is a fixed {{term:substitution}}, and running it
twice gives the original text back. That is why this page works as an Atbash cipher
encoder and decoder in one.

## How to use this tool

- Type or paste your text into {{control:message-input}}; the mirrored
  text appears in {{control:output}}.
- Choose which alphabet gets mirrored with {{control:alphabet-selector}}:
  Latin by default, or German, French, Russian, Ukrainian, Hebrew or
  Greek. With Hebrew, {{control:variant-selector}} also offers the
  sister ciphers Albam and Atbah.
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

## Hebrew Atbash in Jeremiah and Jewish tradition

Atbash began with the Hebrew alphabet. Its 22 letters fold into 11
pairs: א with ת, ב with ש, ג with ר. Pick Hebrew in
{{control:alphabet-selector}} and the tool mirrors Hebrew text the same
way it mirrors Latin.

### Sheshach and Lev-kamai in the Book of Jeremiah

Jeremiah 25:26 and 51:41 name a kingdom called Sheshach (ששך). Mirror
בבל, Babel, and you get ששך. Jeremiah 51:1 speaks of the people of
Lev-kamai (לב קמי). Mirrored, it reads כשדים, Kasdim: the Chaldeans.

The Aramaic Targum reads Sheshach as Babel, and so do the commentators
Rashi (1040–1105) and Radak (about 1160–1235). It was hardly a secret:
verse 51:41 names Babel openly a few words later. Many scholars see a
scribal play on words rather than a disguise.

### Atbash and Albam in the Talmud

The Babylonian Talmud (Shabbat 104a) reads the alphabet pair by pair,
א״ת ב״ש ג״ר ד״ק, and draws a moral lesson from each pair. The same page
then switches to Albam (א״ל ב״ם), the alphabet cut in half.

Sanhedrin 22a tells a story about the writing on Belshazzar's wall in
the Book of Daniel. The king's wise men could not read it, Rav says,
because it was written in Atbash. Mirror מנא מנא תקל ופרסין and you get
`יטת יטת אדך פוגחמט`, the exact letters the Talmud quotes.

### Albam, Atbah and Kabbalah

Atbash has two sister ciphers. The tool offers both when you pick
Hebrew:

- **Albam** (אלב״ם) cuts the alphabet in half: א pairs with ל, ב with מ.
- **Atbah** (את״ח) pairs letters whose numeric values add up to 10 or
  100: א (1) with ט (9), י (10) with צ (90). In the 22-letter form used
  here, ק pairs with ת and ר with ש. ה and נ, left without a partner,
  swap with each other.

Kabbalists count these swaps among the methods of temurah, "exchange".
They sit next to gematria, where every letter is also a number.

### The Baphomet theory

In 1984 the Dead Sea Scrolls scholar Hugh Schonfield proposed that
"Baphomet" is an Atbash code. The Knights Templar were accused of
worshipping an idol of that name. Written in Hebrew, בפומת mirrors into
שופיא, which Schonfield read as Sophia, Greek for "wisdom". Most
historians disagree: the name more likely comes from the Old French
form of "Muhammad". Type בפומת into the tool and judge for yourself.

### The Hebrew mirror table

Each column is one pair. Both letters swap with each other.

|א|ב|ג|ד|ה|ו|ז|ח|ט|י|כ|
|---|---|---|---|---|---|---|---|---|---|---|
|ת|ש|ר|ק|צ|פ|ע|ס|נ|מ|ל|

The final letters ך ם ן ף ץ count as כ מ נ פ צ. The tool folds them
and drops niqqud before mirroring, so pointed text works too. With
{{control:final-forms}} on, word-final letters come out in their final
shape, as in Jeremiah's ששך.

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

### Is Atbash in the Bible?

Yes. Commentators find it in three verses of Jeremiah: 25:26 and 51:41,
where Sheshach stands for Babel, and 51:1, where Lev-kamai stands for
Kasdim, the Chaldeans.

### Can I use Atbash with Hebrew or Greek letters?

Yes. Pick Hebrew or Greek in the alphabet selector. Hebrew has 22
letters, so א swaps with ת; Greek has 24, so Α swaps with Ω.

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
