# Die Schlüsselwort-Chiffre kurz erklärt

Die Schlüsselwort-Chiffre ist eine einfache {{term:substitution}}. Ihr
Geheimtextalphabet entsteht aus einem Wort: Erst kommt das
Schlüsselwort ohne doppelte Buchstaben, dann der Rest des Alphabets in
normaler Reihenfolge. Jeder Klartextbuchstabe wird immer zum selben
Geheimtextbuchstaben. Das ist leicht zu merken und weiterzugeben. Wie
jedes feste Alphabet fällt die Chiffre aber der
{{term:frequency-analysis}} zum Opfer. Das musste Maria Stuart 1586
erfahren.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Das
  Ergebnis erscheint in {{control:output}}.
- Gib das Schlüsselwort in {{control:keyword-input}} ein. Darunter
  zeigt {{control:alphabet-strip}} oben das Klartextalphabet und unten
  das Geheimtextalphabet.
- Kreuze {{control:continuation-toggle}} an, damit das Alphabet beim
  letzten Buchstaben des Schlüsselworts weiterläuft statt bei A.
- Kreuze {{control:free-alphabet-toggle}} an, um ein beliebiges
  Alphabet aus 26 Buchstaben direkt einzugeben. Das Werkzeug prüft,
  dass jeder Buchstabe genau einmal vorkommt.
- Kreuze {{control:keep-spaces}} oder {{control:keep-case}} an, um
  Wortgrenzen und Großbuchstaben zu behalten. Ziffern und Satzzeichen
  fallen weg.
- Klicke auf {{control:swap}}, um mit demselben Schlüsselwort zu
  entschlüsseln.

## Ein kurzes Beispiel

Mit dem Schlüsselwort `KRYPTOS` beginnt das Geheimtextalphabet mit
`KRYPTOSABCDEF…`. Aus `ATTACKATDAWN` wird so `KNNKYDKNPKVG`. Jedes A
ist ein K, jedes T ein N. Genau diese Wiederholung zählt ein
Codeknacker.

## Weiterlesen

- [So funktioniert die Schlüsselwort-Chiffre](/encoder/keyword/learn),
  mit den beiden Alphabetleisten
- [Eine Schlüsselwort-Chiffre ohne Schlüssel knacken](/encoder/keyword/cryptanalysis),
  mit Häufigkeitsanalyse
- [Die Geschichte der Schlüsselwort-Chiffre](/encoder/keyword/history),
  von den Chiffrierhandbüchern bis zur Babington-Verschwörung
- [Übungsaufgaben zur Schlüsselwort-Chiffre](/encoder/keyword/practice)
