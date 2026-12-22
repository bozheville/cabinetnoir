# So funktioniert ROT13

## Die Idee in einem Satz

ROT13 ist eine Caesar-Verschlüsselung, deren Wählscheibe auf einer
halben Umdrehung festklebt. Jeder Buchstabe rückt 13 Stellen im
{{term:alphabet}} weiter, also wird A zu N und N zu A.

## Die Anleitung

1. Zähl 13 Stellen über den Buchstaben hinaus. Oder zähl gar nicht:
   Die zweite Hälfte des Alphabets spiegelt die erste.
2. Ersetze jeden Buchstaben durch seinen Partner. Leerzeichen und
   Großschreibung bleiben, wie sie sind.
3. Zum Rückgängigmachen wiederholst du den Schritt. Weil 13 + 13 = 26
   ist, ergibt zweimal ROT13 wieder den Ausgangstext. Die Operation ist
   ihre eigene Umkehrung.

## Ein Rechenbeispiel

{{example:rot13-basic}}

HELLO wird zu URYYB. Sieh dir die Spalte der Verschiebung an: In jeder
Zeile steht 13, und diese Konstanz ist schon die ganze Chiffre. Prüf
die Symmetrie: U wird wieder zu H, R wieder zu E. Dieselbe Tabelle
gilt in beide Richtungen.

## Die Formel

```
encrypt: y = (x + 13) mod 26
decrypt: y = (x + 13) mod 26   # the same line!
```

Die Wiederholung ist kein Zufall. 13 ist die Hälfte von 26 und die
einzige Verschiebung, die jedem Buchstaben genau einen Partner gibt
und sich selbst umkehrt. Keine andere Caesar-Verschiebung hat diese
Eigenschaft.

## Verschleierung, keine Verschlüsselung

Niemand hat je behauptet, ROT13 sei sicher. Das wäre absurd: kein
Schlüssel, eine feste Zuordnung, sofort umkehrbar. Seine Aufgabe ist
*Bequemlichkeit*. Ein flüchtiger Blick kann den Text nicht aus Versehen
lesen, ein neugieriger Leser deckt ihn ohne Hilfsmittel auf. Stell es
dir als Papiertüte über der Pointe vor, nicht als Tresor um den Schatz.
Die Aufgaben im Bereich „Üben“ öffnen sich alle mit einem Klick.
