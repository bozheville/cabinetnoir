# So entschlüsselst du die Caesar-Verschlüsselung

Um eine Caesar-Nachricht zu entschlüsseln, brauchst du die
Verschiebung des Absenders. Die Entschlüsselung rückt jeden Buchstaben
um so viele Stellen zurück, also wird P wieder zu M. Eine falsche
Verschiebung lässt den Text verschoben, nur um einen anderen Betrag.
Beim lateinischen Alphabet gibt es nur 25 Verschiebungen, du kannst
also auch alle ausprobieren.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Zieh den Schieberegler auf die Verschiebung des Absenders. Stelle die
  Verschiebung selbst ein, nicht 26 minus sie: Das Werkzeug zählt für
  dich rückwärts.
- Wähle das Alphabet des Absenders. Lateinischer Text unter dem
  russischen oder ukrainischen Alphabet ergibt ein leeres Ergebnis,
  weil jeder Buchstabe wegfällt.
- Beim Entschlüsseln gibt es keine Kästchen für Leerzeichen oder
  Großschreibung. Leerzeichen und Großbuchstaben bleiben immer, Ziffern
  und Satzzeichen fallen weg.
- Um eine Antwort zu verschlüsseln, wechsle mit {{control:swap}}
  zurück.

## Ein kurzes Beispiel

`PHHWDWQRRQ` mit einer Verschiebung um 3 ergibt `MEETATNOON`. P rückt
3 Stellen zurück auf M, D rückt zurück auf A. Um 3 zu entschlüsseln
ist dasselbe, wie um 23 zu verschlüsseln: Beides macht aus
`PHHWDWQRRQ` wieder `MEETATNOON`.

Eine falsche Verschiebung sieht genauso fremd aus wie der Geheimtext.
Eine Verschiebung um 2 ergibt `NFFUBUOPPO`, eine um 4 ergibt
`LDDSZSMNNM`. Auch das falsche Alphabet scheitert: Das deutsche hat 30
Buchstaben, also ergibt eine Verschiebung um 3 `NEEUBUOÖÖO`.

## Kein Schlüssel?

- [Wie die Caesar-Verschlüsselung funktioniert und wie du sie knackst](/encoder/caesar/learn):
  {{term:brute-force}} über alle 25 Verschiebungen oder Buchstaben
  zählen mit der {{term:frequency-analysis}}
- [Eine unbekannte Chiffre bestimmen](/identify): Erkennt das Werkzeug
  eine Caesar-Verschiebung, öffnet es diese Seite mit fertig
  eingestelltem Regler
- [Die Geschichte der Caesar-Verschlüsselung](/encoder/caesar/history),
  von Sueton bis zu al-Kindis Buchstabenzählung
- [Übungsaufgaben zur Caesar-Verschlüsselung](/encoder/caesar/practice)
  zum Entschlüsseln
