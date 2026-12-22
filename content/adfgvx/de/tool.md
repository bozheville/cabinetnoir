# Die ADFGVX-Chiffre kurz erklärt

ADFGVX ist die deutsche Feldchiffre von 1918. Sie verbindet zwei
Schritte. Ein {{term:polybius-square}} mit Schlüssel macht aus jedem
Zeichen zwei Buchstaben aus A, D, F, G, V und X. Danach mischt eine
{{term:transposition}} nach Spalten diese Buchstaben mit einem zweiten
Schlüsselwort. Die sechs Buchstaben wurden gewählt, weil sie im
[Morsecode](/encoder/morse/learn) gut zu unterscheiden sind. Der
französische Kryptoanalytiker Georges Painvin knackte sie rechtzeitig
für die Offensive im Juni 1918.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn ein.
  Das Ergebnis erscheint in {{control:output}}, nur mit den
  Buchstaben der Chiffre geschrieben.
- Wähle die Variante. ADFGX nutzt ein 5×5-Quadrat aus Buchstaben (J
  wird zu I). ADFGVX nutzt ein 6×6-Quadrat, das auch die Ziffern 0–9
  enthält.
- Gib das Schlüsselwort für das Quadrat in {{control:square-key}} ein
  und das Schlüsselwort für die Spalten in
  {{control:transposition-key}}.
- Leerzeichen und Satzzeichen fallen weg. In der Variante ADFGX fallen
  auch Ziffern weg.
- Das Gitter wird mit X zu einem vollen Rechteck aufgefüllt. Eine kurze
  Nachricht kann deshalb beim Entschlüsseln mit einem überzähligen
  Buchstaben enden.
- Klicke auf {{control:swap}}, um mit denselben zwei Schlüsseln zu
  entschlüsseln.

## Ein kurzes Beispiel

`ATTACKATDAWN` ergibt mit dem Quadratschlüssel `NIGHT` und dem
Transpositionsschlüssel `GERMAN` den Geheimtext
`AFDAXXXXAAAAVDVVVAFAADAG`. A wird zu `AX`, T wird zu `AV`, und die
Spaltentransposition reißt die Paare auseinander.

## Weiterlesen

- [So funktioniert die ADFGVX-Chiffre](/encoder/adfgvx/learn): Quadrat
  und Spaltentausch
- [Eine ADFGVX-Chiffre ohne Schlüssel knacken](/encoder/adfgvx/cryptanalysis)
- [Die Geschichte der ADFGVX-Chiffre](/encoder/adfgvx/history), von
  Nebel bis Painvin
- [Übungsaufgaben zur ADFGVX-Chiffre](/encoder/adfgvx/practice)
