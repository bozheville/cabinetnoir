# Nihilisten-Chiffre: Schritt-für-Schritt-Anleitungen

## Anleitung 1: deine erste Additionstabelle

1. Öffne das Werkzeug, lass den Quadratschlüssel leer, gib den
   Schlüssel `RUSSIA` ein und verschlüssle `ATTACK AT DAWN`. Die
   Ausgabe ist eine Zahlenfolge.
2. Sieh dir die Additionstabelle unter dem Text an. Jedes Feld zeigt
   für einen Buchstaben `plain + key = sum`. Folge der
   Schlüsselspalte: Sie wiederholt sich alle sechs Buchstaben, so lang
   ist RUSSIA.
3. Wechsle zum Entschlüsseln und füge die Zahlen wieder ein. Die
   Subtraktion macht die Addition Ziffer für Ziffer rückgängig, ganz
   ohne Borgen.

## Anleitung 2: das Quadrat mit Schlüssel

1. Gib einen Quadratschlüssel ein, etwa `MOSCOW`, und verschlüssle
   dieselbe Nachricht. Die Summen ändern sich, weil sich die
   Koordinaten darunter geändert haben. Der additive Schlüssel
   arbeitet auf jedem Quadrat, das er bekommt.
2. Lösche den Quadratschlüssel wieder und vergleiche. Dasselbe
   Schlüsselwort ergibt auf einem anderen Quadrat andere Zahlen. Zwei
   unabhängige Schlüssel, eine Chiffre.

## Anleitung 3: die Periode mit bloßem Auge sehen

1. Verschlüssle eine längere Nachricht mit dem Schlüssel `REVOLUTION`
   (10 Buchstaben). Schreib die Zahlen in Zeilen zu 10, eine
   Schlüsselposition pro Spalte.
2. Sieh dir jede Spalte an. Ihre Werte liegen in einem schmalen Band,
   der Verzerrung durch eine feste Schlüsselzahl. Spalten mit falscher
   Breite streuen.
3. Diese Häufung ist das ganze Geheimnis. Das Band jeder Spalte
   verrät die Schlüsselzahl fast auf den ersten Blick. Die grüne und
   rote Rückmeldung des Knackers macht genau das sichtbar.

## Anleitung 4: die Zehnen

1. Verschlüssle `ZZZZZ` mit dem Schlüssel `ZZZZZ`. Jede Summe ist
   `110`, die größtmögliche: `5 + 5` in beiden Ziffern.
2. Entschlüssle jetzt eine Folge mit `30` oder `100`. Diese Zahlen
   bedeuten eine Spaltensumme von 10 (`2|10`, `9|10`), keine Null.
   Die übergelaufene 10 ist die Eigenheit der Nihilisten-Chiffre, über
   die jeder schnelle Angriff stolpert.
