# Die Affine Chiffre kurz erklärt

Die Affine Chiffre macht aus jedem Buchstaben eine Zahl (A = 0 … Z =
25). Sie multipliziert die Zahl mit `a`, addiert `b` und rechnet modulo
26: `E(x) = a·x + b`. Sie ist eine {{term:substitution}} einen Schritt
jenseits von [Caesar](/encoder/caesar/learn), denn Caesar ist der
Sonderfall `a = 1`. Wer zum ersten Mal übt, was
{{term:modular-arithmetic}} heißt, beginnt klassisch mit ihr.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Das
  Ergebnis erscheint in {{control:output}}.
- Stelle den Multiplikator `a` in {{control:multiplier}} ein. Er darf
  keinen gemeinsamen Teiler mit 26 haben. Deshalb funktionieren nur 1,
  3, 5, 7, 9, 11, 15, 17, 19, 21, 23 und 25. Jeder andere Wert wird
  ignoriert, und der letzte gültige bleibt stehen.
- Stelle die Verschiebung `b` in {{control:shift}} ein, von 0 bis 25.
- Im Verschlüsselungsmodus erhalten die Kästchen „Leerzeichen
  behalten“ und „Groß-/Kleinschreibung behalten“ Wortgrenzen und
  Großbuchstaben. Ziffern und Satzzeichen fallen weg.
- Klicke auf {{control:swap}}, um mit denselben zwei Zahlen zu
  entschlüsseln. Das modulare Inverse berechnet das Werkzeug für dich.

## Ein kurzes Beispiel

`SECRETMESSAGE` mit `a = 3`, `b = 7` ergibt `JTNGTMRTJJHZT`. S ist 18,
und 3 × 18 + 7 = 61. Das ist 9 modulo 26: der Buchstabe J.

## Mehr erfahren

Es gibt nur 12 × 26 = 312 Schlüssel. Zwei bekannte Buchstabenpaare
reichen, um `a` und `b` direkt auszurechnen.

- [So funktioniert die Affine Chiffre](/encoder/affine/learn), mit der
  vollständigen Tabelle Buchstabe für Buchstabe
- [Eine Affine Chiffre ohne Schlüssel knacken](/encoder/affine/cryptanalysis)
- [Die Geschichte der Affinen Chiffre](/encoder/affine/history)
- [Übungsaufgaben zur Affinen Chiffre](/encoder/affine/practice)
