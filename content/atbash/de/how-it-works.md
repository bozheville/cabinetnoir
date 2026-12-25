# So funktioniert Atbasch

## Die Idee in einem Satz

Atbasch ist die einfachste {{term:substitution}}, die es gibt. Du
drehst das {{term:alphabet}} um und tauschst jeden Buchstaben mit
seinem Spiegelbild: A wird zu Z, B zu Y, und der letzte Buchstabe wird
zum ersten.

## Die Anleitung

1. Schreib das Alphabet auf.
2. Schreib darunter dasselbe Alphabet rückwärts.
3. Verschlüssle jeden Buchstaben mit dem Buchstaben darunter. Mehr gibt
   es nicht: kein Schlüssel, keine Wahl, eine einzige feste Zuordnung.
4. Die Entschlüsselung ist derselbe Schritt. Die Zuordnung ist ihre
   eigene Umkehrung, denn zweimal gespiegelt landest du wieder am
   Anfang.

## Ein Rechenbeispiel

{{example:atbash-basic}}

Die Spalte mit den Positionen erzählt schon alles: Ein Buchstabe an
Position `x` wandert immer auf Position `25 − x`. **S** (18) wird zu
**H** (7), denn 18 + 7 = 25. Jede Zeile ist ein gespiegeltes Paar. Die
Mitte des Alphabets (M ↔ N) bildet auf ihren direkten Nachbarn ab.

## Die Formel

Atbasch ist der Sonderfall der Affinen Chiffre mit `a` = `b` = 25:
`y = (25·x + 25) mod 26`, und das vereinfacht sich zu `y = 25 − x`.
Deshalb sind Verschlüsseln und Entschlüsseln derselbe Vorgang. Die
Formel ist ihre eigene Umkehrung.

## Gar kein Schlüssel

Jede Chiffre auf dieser Seite fragt: „Wie lautet der Schlüssel?“
Atbasch ist das Gegenbeispiel, an dem diese Frage erst klar wird. Ein
Alphabet lässt sich nur auf genau eine Weise umdrehen, also ist die
Zuordnung allgemein bekannt. Mit der Alphabetauswahl im Werkzeug
spielst du denselben Trick mit dem deutschen, französischen,
russischen, ukrainischen, hebräischen oder griechischen Alphabet. Der
Spiegel funktioniert mit jeder geordneten Schrift, und das Alphabet ist
die einzige „Wahl“, die bleibt. Im Hebräischen, in dem die Chiffre
ihren Namen trägt, kommen zwei feste Geschwister dazu: Albam tauscht
die beiden Hälften des Alphabets, Atbach paart Buchstaben nach ihrem
Zahlenwert.

{{try:atbash-basic}}
