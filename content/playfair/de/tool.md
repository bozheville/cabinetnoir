# Die Playfair-Verschlüsselung kurz erklärt

Die Playfair-Verschlüsselung verschlüsselt Buchstaben paarweise auf
einem 5×5-Quadrat, das aus einem Schlüsselwort entsteht. Charles
Wheatstone erfand sie 1854. Benannt ist sie nach Lord Playfair, der
sie bekannt machte. Britische Truppen nutzten sie vom Burenkrieg bis
zum Ersten Weltkrieg. Sie arbeitet mit Buchstabenpaaren statt mit
einzelnen Buchstaben. Eine solche Einheit heißt {{term:digraph}}.
Einfaches Buchstabenzählen knackt sie deshalb nicht.

## So benutzt du das Werkzeug

- Tippe deine Nachricht in {{control:message-input}} ein. Die
  verschlüsselten Paare erscheinen in {{control:output}}, durch
  Leerzeichen getrennt.
- Gib ein Schlüsselwort in {{control:key}} ein. Seine Buchstaben füllen
  ohne Wiederholungen zuerst das Quadrat, dann folgt der Rest des
  Alphabets. Ohne Schlüsselwort gibt es keine Ausgabe.
- Nur Buchstaben werden verschlüsselt. J wird mit I zusammengelegt,
  daher hat das Quadrat 25 Felder. Leerzeichen, Ziffern und Satzzeichen
  fallen weg.
- Ein doppelter Buchstabe innerhalb eines Paars wird durch ein X
  getrennt. Hat die Nachricht eine ungerade Länge, ergänzt ein X den
  letzten Buchstaben.
- Klicke auf {{control:swap}}, um mit demselben Schlüsselwort zu
  entschlüsseln. Die Leerzeichen zwischen den Paaren sind optional.
  Rechne mit einem I, wo ein J stand, und mit übrigen Füll-X.

## Ein kurzes Beispiel

`HIDE THE GOLD` mit dem Schlüsselwort `PLAYFAIR EXAMPLE` ergibt
`BM OD ZB XD NA GE`. Die Paare sind HI, DE, TH, EG, OL und D mit einem
Füll-X.

## Weiterlesen

- [So funktioniert die Playfair-Verschlüsselung](/encoder/playfair/learn):
  das Quadrat und die drei Paarregeln
- [Eine Playfair-Verschlüsselung ohne Schlüssel knacken](/encoder/playfair/cryptanalysis)
- [Die Geschichte der Playfair-Verschlüsselung](/encoder/playfair/history),
  von einer viktorianischen Abendgesellschaft bis in die Schützengräben
- [Übungsaufgaben zur Playfair-Verschlüsselung](/encoder/playfair/practice)
