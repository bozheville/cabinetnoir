# So entschlüsselst du die Gartenzaun-Chiffre

Um eine Nachricht mit der Gartenzaun-Chiffre zu entschlüsseln, brauchst
du zwei Zahlen: die Schienenzahl und die Startschiene. Das Werkzeug
zeichnet ein leeres {{term:zigzag}} so lang wie der Geheimtext. Es
zählt, wie viele Buchstaben auf jede Schiene fallen. Dann schneidet es
den Geheimtext in Schienen dieser Längen und liest das Zickzack erneut.
Eine falsche Einstellung behält jeden Buchstaben, bringt sie aber
durcheinander.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Wähle die Schienenzahl über {{control:rails-picker}}, von 2 bis 10.
  Voreingestellt ist 3.
- Lege die Startschiene über {{control:offset-picker}} fest. Der
  klassische Zaun beginnt auf der oberen Schiene, so ist es auch
  voreingestellt.
- Leerzeichen, Ziffern und Satzzeichen fallen weg. Der Klartext kommt
  als eine Folge von Großbuchstaben heraus. Die Wortgrenzen setzt du
  selbst.
- Um eine Antwort zu verschlüsseln, schalte über {{control:swap}}
  zurück.

## Ein kurzes Beispiel

`ACDTAKTANTAW` auf 3 Schienen ergibt `ATTACKATDAWN`. Ein Zickzack aus
12 Buchstaben auf 3 Schienen legt 3 Buchstaben auf die obere Schiene, 6
in die Mitte und 3 nach unten. Der Geheimtext zerfällt also in `ACD`,
`TAKTAN` und `TAW`. Das Zickzack nimmt daraus jeweils einen Buchstaben
nach dem anderen.

Eine falsche Einstellung liefert dieselben Buchstaben in falscher
Reihenfolge. Auf 4 Schienen ergibt derselbe Geheimtext
`ADTAATCANWTK`. Auf 3 Schienen mit Start auf Schiene 1 ergibt er
`TTAAKATCAWND`.

## Kein Schlüssel?

- [Eine Gartenzaun-Chiffre ohne Schlüssel knacken](/encoder/railFence/cryptanalysis):
  Probiere jede Schienenzahl und jeden Versatz, bis sich der Text liest
- [So funktioniert die Gartenzaun-Chiffre](/encoder/railFence/learn),
  Schiene für Schiene
- [Die Geschichte der Gartenzaun-Chiffre](/encoder/railFence/history),
  von der Skytale bis zum Bürgerkrieg
- [Übungsaufgaben zur Gartenzaun-Chiffre](/encoder/railFence/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls du nicht sicher
  bist, ob es eine Gartenzaun-Chiffre ist
