# Die Gartenzaun-Chiffre kurz erklärt

Die Gartenzaun-Chiffre (Rail Fence) schreibt die Nachricht im
{{term:zigzag}} über mehrere Zeilen, die Schienen. Danach liest sie die
Schienen nacheinander von oben nach unten. Kein Buchstabe ändert sich,
nur ihre Reihenfolge. Das Verfahren heißt deshalb
{{term:transposition}}. Im Amerikanischen Bürgerkrieg war es schnelle
Bleistiftarbeit für Soldaten und genauso schnell geknackt.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Das
  Ergebnis erscheint in {{control:output}}.
- Wähle über {{control:rails-picker}} die Zahl der Schienen, von 2 bis
  10. Voreingestellt ist 3.
- Lege über {{control:offset-picker}} fest, auf welcher Schiene das
  Zickzack beginnt. Der klassische Zaun startet oben. Jeder andere
  Start versteckt den verräterischen ersten Buchstaben.
- Unter den Einstellungen zeichnet {{control:zigzag-fence}} die
  Buchstaben auf ihre Schienen, während du tippst.
- Nur Buchstaben bleiben erhalten, die Ausgabe steht in
  Großbuchstaben. Kreuze {{control:keep-spaces}} an, damit auch
  Leerzeichen über den Zaun laufen. Ziffern und Satzzeichen fallen weg.
- Klicke auf {{control:swap}}, um mit denselben Schienen und demselben
  Versatz zu entschlüsseln.

## Ein kurzes Beispiel

`ATTACKATDAWN` auf 3 Schienen ergibt `ACDTAKTANTAW`. Die obere Schiene
trägt A, C, D, die mittlere T, A, K, T, A, N, die untere T, A, W. Lies
sie nacheinander: `ACD` + `TAKTAN` + `TAW`.

## Weiterlesen

Es gibt nur eine Handvoll Schienenzahlen und Versätze. Deshalb fällt
jede Gartenzaun-Chiffre, wenn du sie alle durchprobierst.

- [So funktioniert die Gartenzaun-Chiffre](/encoder/railFence/learn),
  Schiene für Schiene
- [Eine Gartenzaun-Chiffre ohne Schlüssel knacken](/encoder/railFence/cryptanalysis)
- [Die Geschichte der Gartenzaun-Chiffre](/encoder/railFence/history),
  von der Skytale bis zum Bürgerkrieg
- [Übungsaufgaben zur Gartenzaun-Chiffre](/encoder/railFence/practice)
