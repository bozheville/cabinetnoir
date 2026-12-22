# So entschlüsselst du die Spaltentransposition

Um eine Spaltentransposition zu entschlüsseln, brauchst du das
Schlüsselwort und die Gittereinstellung des Absenders. Das Werkzeug
bestimmt zuerst die Form des Gitters aus der Länge des Schlüsselworts
und der Nachricht. Dann bringt es die Spalten in ihre Lesereihenfolge
zurück und liest die Zeilen. Ein falsches Schlüsselwort behält jeden
Buchstaben, stellt sie aber in die falsche Reihenfolge.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Gib das Schlüsselwort in {{control:keyword-input}} ein. Es zählt nur
  die alphabetische Reihenfolge seiner Buchstaben. `BCA` entschlüsselt
  also genauso wie `SUN`.
- Für eine doppelte Transposition kreuzt du {{control:double-toggle}}
  an und füllst {{control:second-keyword-input}} aus. Das Werkzeug macht
  zuerst das zweite Schlüsselwort rückgängig, denn der Absender hat es
  zuletzt angewandt. Danach folgt das erste.
- Stelle {{control:grid-toggle}} so ein wie der Absender. Ein
  aufgefülltes Gitter lässt sich mit beiden Einstellungen entschlüsseln.
  Eine kurze letzte Zeile braucht das Kästchen aber angekreuzt.
- Leerzeichen, Ziffern und Satzzeichen fallen weg. Füll-X am Ende
  bleiben im Klartext stehen. Entferne sie selbst.
- Um eine Antwort zu verschlüsseln, schalte über {{control:swap}}
  zurück.

## Ein kurzes Beispiel

`TKDNAAAATCTW` mit dem Schlüsselwort `SUN` ergibt `ATTACKATDAWN`. Zwölf
Buchstaben unter einem Schlüsselwort mit 3 Buchstaben ergeben 4 Zeilen.
Jede Spalte enthält also 4 Buchstaben. N wird zuerst gelesen. Deshalb
kommt `TKDN` zurück in die dritte Spalte, `AAAA` in die erste und
`TCTW` in die zweite.

Die Gittereinstellung zählt so viel wie das Schlüsselwort.
`ATTACKATDAW` mit kurzer letzter Zeile wird zu `TKDAAAATCTW`.
Lässt du beim Entschlüsseln {{control:grid-toggle}} leer, erhältst du
`ACTATKAWDTA`: die richtigen Buchstaben mit falschen Spaltenlängen.

## Kein Schlüssel?

- [Eine Spaltentransposition ohne Schlüssel knacken](/encoder/columnar/cryptanalysis):
  Finde die Spaltenzahl und ziehe dann die Spalten, bis sich die Zeilen
  wie Englisch lesen
- [So funktioniert die Spaltentransposition](/encoder/columnar/learn),
  Gitter für Gitter
- [Die Geschichte der Spaltentransposition](/encoder/columnar/history),
  von den Schützengräben bis zu den Gedichtschlüsseln der SOE
- [Übungsaufgaben zur Spaltentransposition](/encoder/columnar/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls du nicht sicher
  bist, ob es eine Transposition ist
