# Die Polybios-Chiffre kurz erklärt

Die Polybios-Chiffre schreibt das Alphabet in ein 5×5-Quadrat und
ersetzt jeden Buchstaben durch zwei Ziffern: seine Zeile und seine
Spalte. Der griechische Geschichtsschreiber Polybios beschrieb sie im
2. Jahrhundert v. Chr., um Buchstaben mit Fackeln zu signalisieren.
Für sich genommen ist sie eine einfache {{term:substitution}}. Ihre
Zahlenpaare sind aber der Baustein der
[Nihilisten-Chiffre](/encoder/nihilist/learn), der
[ADFGVX-Chiffre](/encoder/adfgvx/learn) und vieler späterer Verfahren.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn ein.
  Die Koordinaten erscheinen in {{control:output}}.
- Lass das Feld „Quadratschlüssel“ leer, dann gilt das einfache
  A–Z-Quadrat. Oder gib ein Schlüsselwort ein: Seine Buchstaben füllen
  ohne Wiederholung zuerst das Quadrat, danach folgt der Rest des
  Alphabets.
- Das Quadrat hat 25 Felder, also teilen sich I und J eines. Nur
  Buchstaben werden verschlüsselt. Leerzeichen, Ziffern und Satzzeichen
  fallen weg.
- Der Schalter „Paare mit Leerzeichen trennen“ ist standardmäßig an
  und setzt ein Leerzeichen zwischen die Paare.
- Das Quadrat unter den Einstellungen markiert das Feld des letzten
  Buchstabens mit seiner Zeile und Spalte.
- Klicke auf {{control:swap}}, um zu entschlüsseln. Die Ziffern werden
  paarweise gelesen, mit oder ohne Leerzeichen.

## Ein kurzes Beispiel

`HELLO` ergibt im einfachen Quadrat `23 15 31 31 34`: H steht in
Zeile 2, Spalte 3, E in Zeile 1, Spalte 5. `ATTACKATDAWN` ergibt
`11 44 44 11 13 25 11 44 14 11 52 33`.

## Weiterlesen

- [So funktioniert die Polybios-Chiffre](/encoder/polybius/learn),
  Zeile für Zeile
- [Ein Polybios-Quadrat mit Schlüssel knacken](/encoder/polybius/cryptanalysis)
- [Die Geschichte der Polybios-Chiffre](/encoder/polybius/history),
  von griechischen Fackeln bis zu Gefängnismauern
- [Übungsaufgaben zur Polybios-Chiffre](/encoder/polybius/practice)
