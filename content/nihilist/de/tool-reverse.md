# So entschlüsselst du die Nihilisten-Chiffre

Um eine Nihilisten-Nachricht zu entschlüsseln, brauchst du beide
Schlüssel: das Quadrat und das Schlüsselwort. Das Werkzeug macht aus
dem Schlüsselwort Zahlen und zieht sie Ziffer für Ziffer vom
Geheimtext ab. Übrig bleiben einfache Koordinaten im
[Polybios-Quadrat](/encoder/polybius/learn), die das Quadrat wieder in
Buchstaben verwandelt. Ein falsches Schlüsselwort ergibt falsche
Buchstaben oder gar keine.

## So benutzt du das Entschlüsselungswerkzeug

- Füge die Zahlen in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Lass das Feld „Quadratschlüssel“ leer für das einfache A–Z-Quadrat,
  oder gib das Schlüsselwort des Absenders ein.
- Gib den {{term:additive-key}} in das Feld „Schlüsselwort“ ein. Ohne
  ihn gibt es keine Ausgabe.
- Leerzeichen zwischen den Zahlen helfen, sind aber nicht nötig. Ohne
  sie teilt das Werkzeug die Ziffern selbst in gültige Summen.
- J wurde vor dem Verschlüsseln zu I, also kommt es als I zurück.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`53 89 87 54 37 36 53 89 57 54 76 44` ergibt mit dem Schlüssel
`RUSSIA` den Klartext `ATTACKATDAWN`. Die erste Zahl ist 53, R ist 42.
Ziffer für Ziffer: 5 − 4 = 1 und 3 − 2 = 1, also 11, und das ist A.

Ein falsches Schlüsselwort zeigt sich auf zwei Arten. `RUSSKA`
weicht nur im fünften Buchstaben ab und ergibt `ATTABKATDAVN`: Die
Buchstaben 5 und 11 stimmen nicht. Mit `RUSSIAN` fallen manche
Subtraktionen aus dem Quadrat. Das Werkzeug verwirft diese Zahlen, und
übrig bleibt nur `ATTACKBAN`.

## Kein Schlüssel?

- [Eine Nihilisten-Chiffre ohne Schlüssel knacken](/encoder/nihilist/cryptanalysis):
  Finde die Schlüssellänge, lege jede Schlüsselzahl fest, dann baue
  das Quadrat wieder auf
- [So funktioniert die Nihilisten-Chiffre](/encoder/nihilist/learn),
  mit der Additionstabelle
- [Die Geschichte der Nihilisten-Chiffre](/encoder/nihilist/history)
- [Übungsaufgaben zur Nihilisten-Chiffre](/encoder/nihilist/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls du nicht sicher
  bist, ob die Zahlen Nihilisten-Summen sind
