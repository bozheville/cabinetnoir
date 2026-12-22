# So funktioniert die Vigenère-Verschlüsselung

## Die Idee in einem Satz

Vigenère verschiebt jeden Buchstaben im {{term:plaintext}} um einen
anderen Betrag. Der erste Buchstabe rückt um den ersten Buchstaben des
Schlüssels vor, der zweite um den zweiten und so weiter. Ist der
{{term:key}} zu Ende, beginnt er wieder von vorn. Das nennt man
{{term:polyalphabetic}}: Derselbe Klartextbuchstabe kann zu
verschiedenen Buchstaben im {{term:ciphertext}} werden. Eine einfache
{{term:frequency-analysis}} läuft deshalb ins Leere.

## Das Rezept

1. Schreib deine Nachricht auf und behalte nur die Buchstaben. Das
   Werkzeug streicht Leerzeichen und Satzzeichen genauso.
2. Schreib den Schlüssel Buchstabe für Buchstabe unter die Nachricht.
   Wiederhole ihn, bis beide Zeilen gleich lang sind.
3. Schiebe jeden Nachrichtenbuchstaben im {{term:alphabet}} so viele
   Stellen weiter, wie der Schlüsselbuchstabe angibt: A zählt 0, B zählt
   1, … Z zählt 25. Diese Zahl ist die {{term:shift}}.
4. Lies die Buchstaben ab, bei denen du gelandet bist. Das ist der
   Geheimtext.

## Ein Rechenbeispiel

{{example:vigenere-basic}}

Lies die erste Zeile: Der Klartextbuchstabe **A**, verschoben um den
Schlüsselbuchstaben **L** (Position 11), landet auf **L**. Dann
wiederholt sich der Schlüssel `LEMON`. Der zweite Buchstabe rückt also
um **E** vor, der dritte um **M**. Nach dem fünften Buchstaben beginnt
der Schlüssel von vorn. Diese Wiederholung ist zugleich Stärke und
Schwäche der Chiffre.

## Die Formel

Mit A=0 … Z=25 addiert die Verschlüsselung die beiden Positionen. Am
Ende des Alphabets geht es vorn weiter:

```
cipher = (plain + key) mod 26
plain  = (cipher - key + 26) mod 26
```

Die Tafel aller 26 möglichen Verschiebungsalphabete ist die berühmte
*Tabula recta*. Die ganze Tafel brauchst du nie: Eine Spalte pro
Schlüsselbuchstabe genügt.

## Ein anderes Alphabet

Das Werkzeug nutzt standardmäßig das englische Alphabet. Die Chiffre
funktioniert aber mit jeder geordneten Buchstabenreihe. Füge deine
eigene in das Feld „Alphabet“ ein: ein umgeordnetes englisches Alphabet
oder das einer anderen Sprache. Die Rechnung bleibt gleich, nur die
Länge des Alphabets ändert sich. Die Formel rechnet dann mit dieser
Länge statt mit 26.

{{try:vigenere-basic}}
