# Atbasch kurz erklärt

Atbasch spiegelt das {{term:alphabet}}: A tauscht mit Z, B mit Y, C mit
X, und so weiter bis zur Mitte. Das Verfahren begann als Chiffre
hebräischer Schreiber und kommt im Buch Jeremia vor. Schon der Name
setzt sich aus dem ersten, letzten, zweiten und vorletzten hebräischen
Buchstaben zusammen. Es gibt keinen Schlüssel, also ist Atbasch eine
feste {{term:substitution}}. Zweimal angewandt ergibt es wieder den
Ausgangstext. Deshalb verschlüsselt und entschlüsselt diese Seite
Atbasch in einem.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Der
  gespiegelte Text erscheint in {{control:output}}.
- Wähle in {{control:alphabet-selector}} das Alphabet, das gespiegelt
  wird: standardmäßig Lateinisch, oder Deutsch, Französisch, Russisch
  oder Ukrainisch.
- Setze {{control:keep-spaces}} oder {{control:keep-case}}, um
  Wortgrenzen und Großbuchstaben zu behalten. Ziffern, Satzzeichen und
  Buchstaben außerhalb des gewählten Alphabets fallen weg.
- Verschlüsseln und Entschlüsseln sind derselbe Schritt.
  {{control:swap}} ändert nur die Beschriftung. Behalte zum
  Entschlüsseln das Alphabet des Absenders.

## Ein kurzes Beispiel

`REVERSEME` wird zu `IVEVIHVNV`. R ist der 18. Buchstabe und landet
auf I, dem 9. von hinten. E landet auf V. Gib `IVEVIHVNV` wieder ein,
und `REVERSEME` kommt zurück.

## Die Spiegeltabelle von Atbasch

Die Tabelle ist schon die ganze Chiffre. Such deinen Buchstaben in der
ersten Zeile, sein Partner im Geheimtext steht darunter.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Fragen

### Ist Verschlüsseln mit Atbasch dasselbe wie Entschlüsseln?

Ja. Der Spiegel ist seine eigene Umkehrung: Wendest du ihn zweimal auf
eine Nachricht an, kommt der Ausgangstext zurück. Ein Schritt erledigt
beide Aufgaben.

### Braucht Atbasch einen Schlüssel?

Nein. Ein Alphabet lässt sich nur auf genau eine Weise umdrehen. Die
Zuordnung ist also fest und öffentlich. Die einzige Einstellung ist
das Alphabet, das das Werkzeug spiegelt.

### Was bedeutet „Atbasch“?

Der Name buchstabiert die Methode mit hebräischen Buchstaben: Aleph,
Taw, Bet, Schin. Aleph und Taw sind der erste und der letzte Buchstabe
des Alphabets, Bet und Schin der zweite und der vorletzte.

### Wie entschlüssele ich eine Atbasch-Nachricht?

Genauso, wie du sie verschlüsselst. Füge den Geheimtext in das Werkzeug
ein, und der Spiegel liefert den Klartext. Behalte das Alphabet des
Absenders, sonst landen die Buchstaben an den falschen Stellen.

## Mehr erfahren

Ohne jeden Schlüssel heißt Atbasch „knacken“ nur: es erkennen.
Probier den Spiegel einmal aus. Entweder ergibt sich Sinn, oder es ist
etwas anderes.

- [So funktioniert Atbasch](/encoder/atbash/learn), mit der
  vollständigen Spiegeltabelle
- [Die Geschichte von Atbasch](/encoder/atbash/history), vom Buch
  Jeremia bis zu Rätselbüchern
- [Übungsaufgaben zu Atbasch](/encoder/atbash/practice)
