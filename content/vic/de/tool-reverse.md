# So entschlüsselst du die VIC-Chiffre

Um eine VIC-Nachricht zu entschlüsseln, brauchst du drei der vier
Geheimnisse: Merksatz, Datum und persönliche Nummer. Das vierte, die
{{term:keygroup}}, steckt in der Nachricht selbst, und das Werkzeug
findet sie allein. Daraus baut es denselben Schlüssel wieder auf. Es
macht beide Transpositionen rückgängig und liest die Ziffern am
Schachbrett zurück. Ein falsches Geheimnis ergibt einen Wirrwarr aus
Buchstaben und Ziffern.

## So benutzt du das Entschlüsselungswerkzeug

- Füge die Fünfergruppen in {{control:message-input}} ein. Der
  Klartext erscheint in {{control:output}}. Leerzeichen zwischen den
  Gruppen sind egal, aber die Zahl der Ziffern muss durch fünf teilbar
  sein.
- Fülle **Merksatz**, **Datum** und **Persönliche Nr.** genau so aus
  wie der Absender.
- **Schlüsselgruppe** ist ausgegraut. Das Feld zeigt die fünf Ziffern,
  die das Werkzeug in der Nachricht gefunden hat. Die sechste Ziffer
  des Datums verrät ihm die Stelle.
- Stelle **Alphabet** auf das Brett des Absenders. Hat er **Nachricht
  halbieren** benutzt, schalte die Option mit derselben Zahl bei
  **Schnitt bei** ein.
- Punkte und Ziffern kommen zurück, Leerzeichen nicht. Am Ende können
  bis zu sechs `X` als Füllung stehen. Ignoriere sie.
- **Schlüsselberechnung zeigen** zeigt dieselben Zeilen A bis S des
  Rechenblatts wie die Seite zum Verschlüsseln.
- Um eine Antwort zu verschlüsseln, wechselst du über {{control:swap}}
  zurück.

## Ein kurzes Beispiel

Füge die 13 Gruppen von der Seite zum Verschlüsseln ein:

`36468 87820 86582 86639 59530 50098 00052 72401 86536 78885 50052
75803 60092`

Gib den Merksatz *Twas the night before Christmas*, das Datum
`13/9/1959` und die persönliche Nummer `6` ein. Das Werkzeug findet
die Schlüsselgruppe `72401` und liefert
`ATTACKATDAWN.BYDAWNIMEAN0500.XXXX`.

Ändere nur die persönliche Nummer auf `7`. Dann lautet die Ausgabe
`R.APBJRRL98550ASRTMJELRRRENGTPNCE`. Das Rechenblatt liefert einen
neuen Schlüssel, und nichts Lesbares bleibt übrig.

## Kein Schlüssel?

Niemand hat die VIC-Chiffre je durch Kryptoanalyse geknackt. Darum hat
diese Seite keinen Knacker für VIC. Das FBI las die Nachricht aus
dem hohlen Nickel erst 1957. In diesem Jahr lief Reino Häyhänen über,
der Spion, für den sie bestimmt war, und übergab seine Geheimnisse.

- [Die VIC-Chiffre knacken](/encoder/vic/learn#breaking-it): warum das
  FBI sie nicht lesen konnte
- [Schritt-für-Schritt-Anleitungen zur VIC-Chiffre](/encoder/vic/learn#guides):
  deine erste Nachricht ver- und entschlüsseln
- [So funktioniert die VIC-Chiffre](/encoder/vic/learn): die
  Schlüsselberechnung, Zeile für Zeile
- [Geschichte der VIC-Chiffre](/encoder/vic/history): der hohle
  Nickel, der übergelaufene Spion und die Verhaftung von Rudolf Abel
- [Aufgaben zur VIC-Chiffre](/encoder/vic/practice): echte
  Nachrichten selbst entschlüsseln
