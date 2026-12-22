# Die Spaltentransposition kurz erklärt

Die Spaltentransposition behält jeden Buchstaben und ändert nur ihre
Reihenfolge. Du schreibst die Nachricht zeilenweise unter ein
Schlüsselwort und liest dann die Spalten in der alphabetischen
Reihenfolge seiner Buchstaben aus. Das Verfahren ist eine
{{term:transposition}}, keine Substitution. Die Buchstabenhäufigkeiten
bleiben also die des Klartexts. Im Ersten Weltkrieg war sie ein
Arbeitspferd an der Front und die zweite Stufe der deutschen
[ADFGVX-Chiffre](/encoder/adfgvx/learn).

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Das
  Ergebnis erscheint in {{control:output}}.
- Gib das Schlüsselwort in {{control:keyword-input}} ein. Darunter
  zeigt {{control:transposition-grid}} den Text zeilenweise. Marken
  geben die Lesereihenfolge der Spalten an.
- Standardmäßig wird die letzte Zeile mit X zu einem vollen Rechteck
  aufgefüllt. Kreuze {{control:grid-toggle}} an, damit sie kurz bleibt.
- Kreuze {{control:double-toggle}} an und fülle
  {{control:second-keyword-input}} aus, um zweimal zu transponieren. So
  machten es Agenten im Krieg.
- Nur Buchstaben bleiben erhalten. Kreuze {{control:keep-spaces}} an,
  um Leerzeichen durch das Gitter mitzunehmen. Ziffern und Satzzeichen
  fallen weg.
- Klicke auf {{control:swap}}, um mit demselben Schlüsselwort und
  denselben Einstellungen zu entschlüsseln.

## Ein kurzes Beispiel

`ATTACKATDAWN` unter dem Schlüsselwort `SUN` füllt vier Zeilen zu je
drei Buchstaben. Im Alphabet kommt N zuerst, dann S, dann U. Gelesen
werden also nacheinander die dritte, die erste und die zweite Spalte:
`TKDN AAAA TCTW`. Das ergibt `TKDNAAAATCTW`.

## Weiterlesen

- [So funktioniert die Spaltentransposition](/encoder/columnar/learn),
  Gitter für Gitter
- [Eine Spaltentransposition ohne Schlüssel knacken](/encoder/columnar/cryptanalysis)
- [Die Geschichte der Spaltentransposition](/encoder/columnar/history),
  von den Schützengräben bis zu den Gedichtschlüsseln der SOE
- [Übungsaufgaben zur Spaltentransposition](/encoder/columnar/practice)
