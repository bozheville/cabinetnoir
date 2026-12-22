# So entschlüsselst du die Playfair-Verschlüsselung

Um eine Playfair-Nachricht zu entschlüsseln, brauchst du das
Schlüsselwort, aus dem das 5×5-Quadrat entstand. Jedes Geheimtextpaar
wird mit denselben drei Regeln rückwärts aufgelöst: in der Zeile nach
links, in der Spalte nach oben oder die Ecken des Rechtecks tauschen.
Ein falsches Schlüsselwort baut ein anderes Quadrat. Dann kommt jedes
Paar als Rauschen heraus.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Die
  Klartextpaare erscheinen in {{control:output}}, durch Leerzeichen
  getrennt.
- Gib das Schlüsselwort in {{control:key}} ein. Groß- und
  Kleinschreibung und Leerzeichen spielen keine Rolle. Nur seine
  Buchstaben ohne Wiederholungen bauen das Quadrat.
- Die Leerzeichen zwischen den Paaren sind optional. Die Zahl der
  Buchstaben muss aber gerade sein. Bei einer ungeraden Zahl gibt es
  keine Ausgabe.
- Das Werkzeug entfernt nichts, was es hinzugefügt hat. Füll-X bleiben
  im Klartext stehen, und ein I kann dort stehen, wo der Absender ein J
  schrieb. Entferne die Füllbuchstaben selbst.
- Um eine Antwort zu verschlüsseln, schalte über {{control:swap}}
  zurück.

## Ein kurzes Beispiel

`BM OD ZB XD NA GE` mit dem Schlüsselwort `PLAYFAIR EXAMPLE` ergibt
`HI DE TH EG OL DX`. Lies das als HIDE THE GOLD: Das letzte X hat nur
die ungerade Buchstabenzahl aufgefüllt.

Füllbuchstaben stehen auch zwischen doppelten Buchstaben. `HELLO` wird
zu `DM YR AN` und entschlüsselt zu `HE LX LO`. Streiche also das X
zwischen den beiden L. Ein kürzeres Schlüsselwort, `PLAYFAIR`, macht
aus dem Beispiel `DH TR WD ZC QP EM`.

## Kein Schlüssel?

- [Eine Playfair-Verschlüsselung ohne Schlüssel knacken](/encoder/playfair/cryptanalysis),
  mit Paarstatistik und schrittweiser Verbesserung des Quadrats. Jedes
  Paar ist ein {{term:digraph}}
- [So funktioniert die Playfair-Verschlüsselung](/encoder/playfair/learn):
  das Quadrat und die drei Paarregeln
- [Die Geschichte der Playfair-Verschlüsselung](/encoder/playfair/history),
  von einer viktorianischen Abendgesellschaft bis in die Schützengräben
- [Übungsaufgaben zur Playfair-Verschlüsselung](/encoder/playfair/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls du nicht sicher
  bist, ob es Playfair ist
