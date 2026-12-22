# So dekodierst du ROT13

Um ROT13 zu dekodieren, brauchst du gar nichts: Der Schlüssel steckt im
Namen. Jeder Buchstabe rückt 13 Stellen weiter. Das Alphabet hat 26
Buchstaben, also holt derselbe Schritt, der den Text verborgen hat, ihn
zurück. Sieht das Ergebnis noch nach Unsinn aus, war der Text von
vornherein kein ROT13.

## So benutzt du das Dekodierwerkzeug

- Füge den ROT13-Text in {{control:message-input}} ein. Der dekodierte
  Text erscheint in {{control:output}}.
- Es gibt nichts einzustellen. Die Verschiebung ist immer 13, das
  Alphabet immer A–Z.
- Leerzeichen und Großbuchstaben bleiben, wo sie waren. Ziffern,
  Satzzeichen und Buchstaben außerhalb von A–Z, etwa é oder
  kyrillische, fallen weg.
- {{control:swap}} ändert nur die Beschriftung. Dekodieren und
  Kodieren liefern dasselbe Ergebnis, also taugen beide Seiten.

## Ein kurzes Beispiel

`URYYBJBEYQ` ergibt `HELLOWORLD`. U rückt 13 Stellen weiter auf H, R
auf E, und das doppelte Y wird zum doppelten L. Mit Leerzeichen und
Großbuchstaben ergibt `Uryyb, jbeyq!` den Text `Hello world`: Komma
und Ausrufezeichen sind weg.

Text aus einer anderen Chiffre bleibt unlesbar. Der Caesar-Geheimtext
`PHHWDWQRRQ`, um 3 verschoben, kommt als `CUUJQJDEED` heraus. Passiert
das, war die Verschiebung nicht 13.

## Nicht sicher, ob es ROT13 ist?

- [Wie ROT13 funktioniert und warum es nichts zu knacken gibt](/encoder/rot13/learn):
  kein Schlüssel zu finden, nur derselbe Schritt noch einmal
- [Eine unbekannte Chiffre bestimmen](/identify), wenn ROT13 keinen
  Sinn ergibt. Das Werkzeug prüft auch andere Caesar-Verschiebungen
- [Die Geschichte von ROT13](/encoder/rot13/history), von
  Usenet-Spoilern bis zu Geocaching-Rätseln
- [Übungsaufgaben zu ROT13](/encoder/rot13/practice) zum Dekodieren
