# Die Saknussemm-Chiffre kurz erklärt

Die Saknussemm-Chiffre stammt aus Jules Vernes Roman „Reise zum
Mittelpunkt der Erde“ (1864). Sie ist das Runenpergament, das
Professor Lidenbrock nach Island schickt. Es handelt sich um eine
{{term:transposition}} in zwei Zügen. Erst wird die Nachricht
rückwärts geschrieben. Dann werden die umgedrehten Buchstaben auf
spaltenförmige Gruppen verteilt. Die Buchstaben bleiben also gleich,
nur ihre Reihenfolge ändert sich.

## So benutzt du das Werkzeug

- Tippe deine Nachricht in {{control:message-input}} ein. Die Gruppen
  erscheinen Zeile für Zeile in {{control:output}}, in einer
  Festbreitenschrift.
- Nur Buchstaben bleiben erhalten. Leerzeichen, Ziffern und Satzzeichen
  fallen weg.
- Lege mit {{control:cluster-width-picker}} fest, wie viele Buchstaben
  jede Gruppe enthält (2 bis 12, Standard 7). Mit
  {{control:clusters-per-line-picker}} bestimmst du, wie viele Gruppen
  in jeder Zeile stehen (2 bis 6, Standard 3). Die Standardwerte sind
  die Form des Pergaments.
- Klicke auf {{control:load-parchment}}, um die Eingabe mit dem Text
  aus dem Roman zu füllen.
- Klicke auf {{control:swap}}, um mit derselben Form zu entschlüsseln.
  Leerzeichen zwischen den Gruppen helfen dem Werkzeug, die Grenzen zu
  finden. Ein Block ohne Lücken funktioniert aber auch.

## Ein kurzes Beispiel

`SNEFFELS` mit 3 Buchstaben pro Gruppe und 2 Gruppen pro Zeile ergibt

```
SF LE
EN FS
```

Rückwärts gelesen wird SNEFFELS zu SLEFFENS. Auf vier Gruppen verteilt
lauten sie SF, LE, EN und FS.

## Weiterlesen

- [So funktioniert die Saknussemm-Chiffre](/encoder/saknussemm/learn),
  Schritt für Schritt
- [Die Geschichte der Saknussemm-Chiffre](/encoder/saknussemm/history),
  von Vernes Roman bis zu Rätselbüchern
- [Übungsaufgaben zur Saknussemm-Chiffre](/encoder/saknussemm/practice)
