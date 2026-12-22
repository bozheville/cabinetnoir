# ROT13 kurz erklärt

ROT13 ist eine [Caesar-Verschlüsselung](/encoder/caesar/learn) mit
einer festen Verschiebung um 13. Das lateinische {{term:alphabet}} hat
26 Buchstaben, also bringt eine zweifache Verschiebung um 13 jeden
Buchstaben zurück. Derselbe Schritt kodiert und dekodiert. Im Usenet
verbarg man damit Spoiler und Pointen. ROT13 schützt vor einem
flüchtigen Blick, nie vor jemandem, der es wissen will.

## So benutzt du das Werkzeug

- Tippe oder füge Text in {{control:message-input}} ein. Das Ergebnis
  erscheint schon beim Tippen in {{control:output}}.
- Es gibt keinen Schlüssel und keine Einstellung: Die Verschiebung ist
  immer 13, das Alphabet immer A–Z.
- Leerzeichen, Satzzeichen, Ziffern und Großbuchstaben bleiben genau,
  wie sie sind. Nur lateinische Buchstaben ändern sich. Buchstaben mit
  Akzent und nichtlateinische Buchstaben fallen weg, wie im
  Caesar-Werkzeug.
- {{control:swap}} ändert nur die Beschriftung: Kodieren und
  Dekodieren liefern dasselbe Ergebnis.

## Ein kurzes Beispiel

`HELLOWORLD` wird zu `URYYBJBEYQ`. H rückt 13 Stellen vor auf U, E auf
R. Schickst du `URYYBJBEYQ` noch einmal durch das Werkzeug, kommt
`HELLOWORLD` zurück.

## Mehr erfahren

ROT13 hat genau einen Schlüssel und bietet daher gar keinen Schutz.
Wer es erkennt, kann es lesen. Ein Text voller `gur` und `naq` (`the`
und `and`) verrät sich sofort.

- [So funktioniert ROT13](/encoder/rot13/learn), und warum die 13
  besonders ist
- [Die Geschichte von ROT13](/encoder/rot13/history), vom Usenet bis
  zu Geocaching-Rätseln
- [Übungsaufgaben zu ROT13](/encoder/rot13/practice)
