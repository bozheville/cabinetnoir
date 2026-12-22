# So dekodierst du den Morsecode

Um Morsecode zu dekodieren, brauchst du keinen Schlüssel. Das Werkzeug
schlägt jedes Muster in der internationalen Tabelle (ITU) nach.
Entscheidend sind die Pausen. Ein Leerzeichen beendet einen Buchstaben,
ein Schrägstrich ein Wort. Fehlt eine Pause oder ist eine zu viel,
bekommst du andere Buchstaben, aber keine Fehlermeldung.

## So nutzt du das Dekodierwerkzeug

- Füge den Morsecode in {{control:message-input}} ein. Die Buchstaben
  erscheinen in {{control:output}} als Großbuchstaben.
- Die Auswahl für Punkt- und Strichzeichen fehlt in diesem Modus.
  Jedes der Zeichen `.`, `*` und `•` gilt als Punkt, jedes der Zeichen
  `-`, `_` und `~` als Strich.
- Setze ein Leerzeichen zwischen Buchstaben und einen Schrägstrich `/`
  zwischen Wörter. Leerzeichen um den Schrägstrich sind freiwillig.
- Ein Muster, das nicht in der Tabelle steht, fällt ohne Warnung weg.
  Buchstaben ohne Pause verschmelzen zu einem langen Muster. Das ergibt
  einen anderen Buchstaben oder fällt ebenfalls weg.
- Um eine Antwort zu kodieren, wechsle mit einem Klick auf
  {{control:swap}} zurück.

## Ein kurzes Beispiel

`-- • • - / -- •` ergibt `MEET ME`, und `••• --- •••` ergibt `SOS`.
Auch `-- . . - / -- .`, mit einfachen Punkten getippt, ergibt `MEET ME`.

Die Pausen tragen so viel Bedeutung wie die Signale. Lass das
Leerzeichen zwischen den beiden E weg, und `-- •• - / -- •` ergibt
`MIT ME`: Zwei Punkte hintereinander sind ein I. Ersetze den
Schrägstrich durch ein doppeltes Leerzeichen, und die Wörter laufen
zu `MEETME` zusammen.

## Bist du nicht sicher, ob es Morsecode ist?

Hier gibt es keinen Schlüssel zu finden. Sobald die Pausen stimmen,
ist die Nachricht gelesen.

- [Eine unbekannte Chiffre bestimmen](/identify), falls die Punkte und
  Striche für etwas anderes stehen
- [So funktioniert der Morsecode](/encoder/morse/learn): Takt, Pausen
  und die ganze Tabelle
- [Die Geschichte des Morsecodes](/encoder/morse/history), von Samuel
  Morse bis SOS
- [Übungsaufgaben zum Morsecode](/encoder/morse/practice) zum
  Dekodieren
