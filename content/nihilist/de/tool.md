# Die Nihilisten-Chiffre kurz erklärt

Die Nihilisten-Chiffre macht aus Buchstaben Koordinaten im
[Polybios-Quadrat](/encoder/polybius/learn). Dann addiert sie einen
sich wiederholenden Schlüssel, der ebenfalls in Koordinaten übersetzt
ist. Die Addition läuft Ziffer für Ziffer ohne Übertrag. So entsteht
eine Folge aus zwei- oder dreistelligen Zahlen. Russische
Revolutionäre nutzten sie in den 1880er-Jahren, um Briefe an den
Gefängniszensoren des Zaren vorbeizubringen.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn ein.
  Die Zahlen erscheinen in {{control:output}}.
- Das Feld „Quadratschlüssel“ ist optional. Lass es leer für das
  einfache A–Z-Quadrat, oder gib ein Schlüsselwort ein, um das Quadrat
  zu mischen.
- Das Feld „Schlüsselwort“ enthält den {{term:additive-key}}. Er
  wiederholt sich über die ganze Nachricht. Ohne ihn gibt es keine
  Ausgabe.
- Nur Buchstaben werden verschlüsselt, und J wird zu I. Leerzeichen,
  Ziffern und Satzzeichen fallen weg.
- Die Additionstabelle unter dem Text zeigt für jeden Buchstaben
  `plain + key = sum`. Die Summen reichen von 22 bis 110: Eine
  Stellensumme von 10 rückt in die nächste Stelle. `ZZZZZ` ergibt mit
  dem Schlüssel `ZZZZZ` also `110 110 110 110 110`.
- Klicke auf {{control:swap}}, um mit denselben zwei Schlüsseln zu
  entschlüsseln.

## Ein kurzes Beispiel

`ATTACKATDAWN` ergibt mit dem Schlüssel `RUSSIA` die Folge
`53 89 87 54 37 36 53 89 57 54 76 44`. Das erste A ist 11, R ist 42:
11 + 42 = 53.

## Weiterlesen

Jede Schlüsselzahl verschiebt ihre Spalte von Summen um einen festen
Betrag. Schreibst du die Zahlen in Zeilen, zeigt sich deshalb die
Schlüssellänge.

- [So funktioniert die Nihilisten-Chiffre](/encoder/nihilist/learn),
  mit der Additionstabelle
- [Eine Nihilisten-Chiffre ohne Schlüssel knacken](/encoder/nihilist/cryptanalysis)
- [Die Geschichte der Nihilisten-Chiffre](/encoder/nihilist/history)
- [Übungsaufgaben zur Nihilisten-Chiffre](/encoder/nihilist/practice)
