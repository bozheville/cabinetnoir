# So entschlüsselst du Atbasch

Um Atbasch zu entschlüsseln, brauchst du keinen Schlüssel, nur das
Alphabet, das der Absender gespiegelt hat. Die Entschlüsselung spiegelt
den Text noch einmal: Z wird wieder zu A, Y zu B. Die einzige
Einstellung, die schiefgehen kann, ist das Alphabet. Spiegelst du mit
dem falschen, landen die Buchstaben an den falschen Stellen.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Wähle in {{control:alphabet-selector}} das Alphabet des Absenders.
  Das französische Alphabet ist hier schlicht A–Z, es entschlüsselt
  also genau wie das lateinische. Hebräisch und Griechisch gibt es
  auch. Bei Hebräisch schaltet {{control:variant-selector}} auf Albam
  oder Atbach um.
- Beim Entschlüsseln gibt es keine Kästchen für Leerzeichen oder
  Großschreibung. Leerzeichen und Großbuchstaben bleiben immer.
  Ziffern, Satzzeichen und Buchstaben außerhalb des Alphabets fallen
  weg.
- {{control:swap}} wechselt zum Verschlüsseln, und das ist derselbe
  Spiegel. Nur die Beschriftung ändert sich.

## Ein kurzes Beispiel

`IVEVIHVNV` ergibt `REVERSEME`. I ist der 9. Buchstabe und landet auf
R, dem 9. von hinten. V landet auf E. Mit Leerzeichen und
Großbuchstaben ergibt `Ivevihv nv!` den Text `Reverse me`, ohne das
Ausrufezeichen.

Das falsche Alphabet zeigt, wie wichtig die Einstellung ist. Mit dem
deutschen Alphabet, das 30 Buchstaben hat, ergibt `IVEVIHVNV` den Text
`QCUCQRCMC`. Mit dem russischen, ukrainischen, hebräischen oder
griechischen Alphabet bleibt die Ausgabe leer, weil kein lateinischer
Buchstabe übrig bleibt. Umgekehrt gilt dasselbe: Hebräischer
Geheimtext ergibt mit dem lateinischen Alphabet nichts.

## Hebräisches Atbasch entschlüsseln

Wähle Hebräisch in {{control:alphabet-selector}} und füge ששך ein. Das
Werkzeug liefert בבל, Babel. So erklärt Raschi das Wort Scheschach in
Jeremia 25,26, und der aramäische Targum übersetzt den Namen mit
Babel. Endbuchstaben und Nikkud werden vor dem Spiegeln gefaltet, also
gilt ך als כ und landet auf ל. {{control:final-forms}} legt fest, ob Buchstaben am Wortende im
Klartext als ך ם ן ף ץ erscheinen.

Probier לב קמי aus Jeremia 51,1: Es ergibt כש דים, Kasdim, die
Chaldäer. Die Geschichte dieser Verse, den Talmud und die
Schwesterchiffren Albam und Atbach findest du auf der
[Seite zum Verschlüsseln mit Atbasch](/encoder/atbash/direct).

## Die Spiegeltabelle von Atbasch

Der Spiegel ist schon die ganze Chiffre. Such den Geheimtextbuchstaben
in der zweiten Zeile, sein Partner im Klartext steht darüber.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Nicht sicher, ob es Atbasch ist?

- [Wie Atbasch funktioniert und warum es sofort fällt](/encoder/atbash/learn),
  mit der vollständigen Spiegeltabelle
- [Eine unbekannte Chiffre bestimmen](/identify), wenn der Spiegel
  keinen Sinn ergibt. Das Werkzeug prüft Atbasch, Caesar-Verschiebungen
  und mehr
- [Die Geschichte von Atbasch](/encoder/atbash/history), vom Buch
  Jeremia bis zu Rätselbüchern
- [Übungsaufgaben zu Atbasch](/encoder/atbash/practice) zum
  Entschlüsseln
