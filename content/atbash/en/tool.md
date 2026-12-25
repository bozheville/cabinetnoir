# About the Atbash cipher

Atbash mirrors the {{term:alphabet}}: A swaps with Z, B with Y, C with
X, and so on to the middle. The name is Hebrew, built from the first,
last, second and second-to-last letters of the Hebrew alphabet. The
Talmud lists its letter pairs, and Jewish commentators read it in the
Book of Jeremiah.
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

Atbash is named in Hebrew, and its earliest known examples are Hebrew.
The 22 letters fold into 11 pairs: א with ת, ב with ש, ג with ר.
Pick Hebrew in {{control:alphabet-selector}} and the tool mirrors
Hebrew text the same way it mirrors Latin.

### Sheshach and Lev-kamai in the Book of Jeremiah

Jeremiah 25:26 and 51:41 name a kingdom called Sheshach (ששך). No
other ancient source names such a place. Mirror בבל, Babel, and
you get ששך. Jeremiah 51:1 speaks of the people of Lev-kamai (לב קמי).
Mirrored, it reads כשדים, Kasdim: the Chaldeans.

The Atbash reading comes from Jewish commentary. The Aramaic Targum
simply translates the names as Babel and the Chaldeans. The medieval
commentators Rashi (1040–1105) and Radak (about 1160–1235) explain
them by Atbash.{{flag:tradition}}

Many modern scholars and Bible translations accept the reading for
Sheshach, since verse 51:41 sets it in parallel with Babel. The NIV,
for example, notes that "Sheshak is a cryptogram for Babylon". The
verses never say they use a cipher, though, and nobody knows why the
writer would have used one.

### Atbash and Albam in the Talmud

The Babylonian Talmud (Shabbat 104a) reads the alphabet pair by pair,
א״ת ב״ש ג״ר ד״ק, and draws a moral lesson from each pair. The same page
then switches to Albam (א״ל ב״ם), the alphabet cut in half. Here the
Atbash pairs are written out in the text itself.

Sanhedrin 22a asks why Belshazzar's wise men, in the Book of Daniel,
could not read the writing on the wall. Rav answers that it was
written "in gematria", as `יטת יטת אדך פוגחמט`. Rashi explains these
letters as Atbash of מנא מנא תקל ופרסין, and the tool gives the same
result. Shmuel, Rabbi Yohanan and Rav Ashi propose other letter games
on the same page, so the Talmud records a debate, not one answer.

### Albam, Atbah and Kabbalah

Atbash has two sister ciphers. The tool offers both when you pick
Hebrew:

- **Albam** (אלב״ם) cuts the alphabet in half: א pairs with ל, ב with מ.
- **Atbah** (את״ח) pairs letters whose numeric values add up to 10 or
  100: א (1) with ט (9), י (10) with צ (90). In the 22-letter form used
  here, ק pairs with ת and ר with ש. ה and נ, left without a partner,
  swap with each other.

In Kabbalah these swaps belong to temurah, "exchange": a way of
reading a text by trading letters. It sits next to gematria, where
every letter is also a number. Both are methods of interpretation.
They show what a reader can find in a text, not what its author
intended.{{flag:tradition}}

### The Baphomet hypothesis

In 1984 the Dead Sea Scrolls scholar Hugh Schonfield proposed that
"Baphomet" is an Atbash code. The Knights Templar were accused of
worshipping an idol of that name. Written in Hebrew, בפומת mirrors into
שופיא, which Schonfield read as Sophia, Greek for "wisdom".{{flag:tradition}}
No document supports this, and historians reject it: the name most
likely comes from the Old French form of "Muhammad". The tool shows the
letter swap, but a letter swap alone proves no hidden meaning.

{{note:tradition}}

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

The Bible never names Atbash. Jewish commentators such as Rashi and
Radak read two names in Jeremiah as Atbash: Sheshach (25:26, 51:41) for
Babel and Lev-kamai (51:1) for Kasdim, the Chaldeans. Many modern
scholars accept this for Sheshach. It remains an interpretation of the
text, not a statement the text makes, and not a matter of religious
doctrine.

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
