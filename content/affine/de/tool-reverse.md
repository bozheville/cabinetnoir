# So entschlüsselst du die Affine Chiffre

Um eine Affine Nachricht zu entschlüsseln, brauchst du beide Zahlen des
Schlüssels: den Multiplikator `a` und die Verschiebung `b`. Die
Entschlüsselung zieht zuerst `b` ab. Dann multipliziert sie mit dem
Inversen von `a` modulo 26. Ist eine der Zahlen falsch, landen die
meisten Buchstaben falsch, und der Text bleibt fremd.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Gib das `a` des Absenders in {{control:multiplier}} ein. Tippe den
  Multiplikator der Verschlüsselung, nicht sein Inverses: Das Inverse
  findet das Werkzeug selbst.
- Nur 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23 und 25 werden angenommen.
  Jeder andere Wert wird ignoriert und der letzte gültige bleibt
  stehen. Prüf also das Feld.
- Gib das `b` des Absenders in {{control:shift}} ein.
- Beim Entschlüsseln gibt es keine Kästchen für Leerzeichen oder
  Großschreibung. Leerzeichen und Großbuchstaben bleiben immer, Ziffern
  und Satzzeichen fallen weg.
- Um eine Antwort zu verschlüsseln, wechsle mit {{control:swap}}
  zurück.

## Ein kurzes Beispiel

`JTNGTMRTJJHZT` mit `a = 3`, `b = 7` ergibt `SECRETMESSAGE`. Das
Inverse von 3 modulo 26 ist 9, denn 3 × 9 = 27. J ist 9, und
9 × (9 − 7) = 18: der Buchstabe S.

Jede der beiden Zahlen verdirbt den Text auf ihre eigene Weise. Mit
`b = 8` ergibt derselbe Geheimtext `JVTIVKDVJJRXV`, mit `a = 5` ergibt
er `QSWFSBCSQQAOS`. Doppelte Buchstaben bleiben doppelt, denn ein
Buchstabe wird immer auf genau einen Buchstaben abgebildet.

## Kein Schlüssel?

- [Eine Affine Chiffre ohne Schlüssel knacken](/encoder/affine/cryptanalysis):
  die 12 Multiplikatoren ordnen, dann die Verschiebung an einem
  Diagramm der {{term:frequency-analysis}} ablesen
- [So funktioniert die Affine Chiffre](/encoder/affine/learn), mit der
  vollständigen Tabelle Buchstabe für Buchstabe
- [Die Geschichte der Affinen Chiffre](/encoder/affine/history)
- [Übungsaufgaben zur Affinen Chiffre](/encoder/affine/practice) zum
  Entschlüsseln
