# Die Autokey-Verschlüsselung kurz erklärt

Die Autokey-Verschlüsselung ist eine
[Vigenère-Verschlüsselung](/encoder/vigenere/learn), deren Schlüssel
sich nie wiederholt. Ein kurzer {{term:primer}} beginnt den Schlüssel,
danach setzt die Nachricht selbst ihn fort. So fehlt die
wiederkehrende Periode, an der das gewöhnliche Vigenère scheitert.
Giovan Battista Bellaso schlug die Idee 1553 vor. Blaise de Vigenère
veröffentlichte 1586 die Form, die meist nach ihm benannt wird.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn dort
  ein. Das Ergebnis zeigt {{control:output}}.
- Trag einen Startschlüssel in {{control:key}} ein. Üblich sind vier bis
  sechs Buchstaben. Ohne Startschlüssel gibt es keine Ausgabe.
- Die Zeile mit dem Schlüsselstrom unter den Bedienelementen zeigt den
  Startschlüssel markiert. Danach folgt dein eigener Klartext, der den
  Schlüssel liefert.
- Verschlüsselt werden nur die Buchstaben A–Z. Leerzeichen, Ziffern und
  Satzzeichen fallen weg, die Ausgabe steht in Großbuchstaben.
- Klicke auf {{control:swap}}, um mit demselben Startschlüssel zu
  entschlüsseln. Das Werkzeug baut den Schlüsselstrom aus jedem
  zurückgewonnenen Buchstaben neu auf.

## Ein kurzes Beispiel

`ATTACKATDAWN` mit dem Startschlüssel `QUEENLY` ergibt `QNXEPVYTWTWP`.
Die ersten sieben Buchstaben nutzen Q, U, E, E, N, L, Y. Ab dem achten
Buchstaben ist der Schlüssel der Klartext selbst: A, T, T, A, C.

## Weiterlesen

Klartext und Schlüssel sind derselbe Text. Deshalb verrät ein geratenes
Wort ({{term:crib}}), das du am Geheimtext entlangschiebst, das nächste
Stück des Schlüssels.

- [So funktioniert die Autokey-Verschlüsselung](/encoder/autokey/learn),
  Buchstabe für Buchstabe
- [Eine Autokey-Nachricht ohne Schlüssel knacken](/encoder/autokey/cryptanalysis),
  indem du ein wahrscheinliches Wort verschiebst
- [Die Geschichte der Autokey-Verschlüsselung](/encoder/autokey/history),
  von Bellaso bis Vigenère
- [Übungsaufgaben zur Autokey-Verschlüsselung](/encoder/autokey/practice)
