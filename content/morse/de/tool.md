# Der Morsecode kurz erklärt

Der Morsecode schreibt jeden Buchstaben und jede Ziffer als kurzes
Muster aus {{term:dot}} und {{term:dash}}. Er entstand in den 1830er
und 1840er Jahren für den Telegrafen. Funkamateure tasten ihn bis
heute. Er ist eine {{term:encoding}}, keine Chiffre: Die Tabelle ist
öffentlich, und es gibt keinen Schlüssel. Dieses Werkzeug folgt dem
internationalen Alphabet (ITU).

## So nutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein. Der Morsecode
  erscheint in {{control:output}}. Zwischen Buchstaben steht ein
  Leerzeichen, zwischen Wörtern ein Schrägstrich `/`.
- Kodiert werden die Buchstaben A–Z und die Ziffern 0–9. Satzzeichen
  und Buchstaben mit Akzent fallen weg.
- Über {{control:dot-symbol}} und {{control:dash-symbol}} wählst du,
  welche Zeichen für Punkt und Strich stehen. Die Muster bleiben
  gleich.
- Klicke auf {{control:swap}}, um zu dekodieren. Setze ein Leerzeichen
  zwischen Buchstaben und einen Schrägstrich zwischen Wörter. Alle
  üblichen Zeichen für Punkt und Strich werden erkannt.

## Ein kurzes Beispiel

Aus `SOS` wird `••• --- •••`: drei Punkte, drei Striche, drei Punkte.
Aus `MEET ME` wird `-- • • - / -- •`. Achte auf den Schrägstrich
zwischen den Wörtern.

## Weiterlesen

Die häufigsten Buchstaben haben die kürzesten Muster: E ist ein
einzelner Punkt, T ein einzelner Strich.

- [So funktioniert der Morsecode](/encoder/morse/learn): Takt, Pausen
  und die ganze Tabelle
- [Die Geschichte des Morsecodes](/encoder/morse/history), von Samuel
  Morse bis SOS
- [Übungsaufgaben zum Morsecode](/encoder/morse/practice)
