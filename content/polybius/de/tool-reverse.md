# So entschlüsselst du die Polybios-Chiffre

Um eine Polybios-Nachricht zu entschlüsseln, brauchst du das Quadrat,
mit dem sie geschrieben wurde. Das ist entweder das einfache
A–Z-Quadrat oder das Schlüsselwort, das es gemischt hat. Das Werkzeug
teilt die Ziffern in Paare und liest jedes Paar als Zeile und Spalte.
Mit dem falschen Quadrat landet trotzdem jedes Paar auf einem
Buchstaben: Du bekommst lesbare Buchstaben ohne Sinn.

## So benutzt du das Entschlüsselungswerkzeug

- Füge die Ziffern in {{control:message-input}} ein. Die Buchstaben
  erscheinen in {{control:output}}.
- Lass das Feld „Quadratschlüssel“ leer für das einfache Quadrat, oder
  gib das Schlüsselwort des Absenders ein.
- Leerzeichen zwischen den Paaren spielen keine Rolle: `23 15` und
  `2315` ergeben dasselbe. Alles, was keine Ziffer ist, wird ignoriert.
- Eine einzelne Ziffer am Ende hat keinen Partner und fällt weg.
- I und J teilen sich ein Feld. Ein J im Original kommt also als I
  zurück.
- Das Quadrat unter den Einstellungen markiert das Feld des letzten
  Paars.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`23 15 31 31 34` ergibt im einfachen Quadrat `HELLO`. Das erste Paar
ist Zeile 2, Spalte 3, also das Feld von H.
`11 44 44 11 13 25 11 44 14 11 52 33` ergibt `ATTACKATDAWN`.

Ein falsches Quadrat sieht nicht kaputt aus. Mit dem Quadratschlüssel
`NIGHT` ergibt dasselbe `23 15 31 31 34` den Text `CTFFM`. Das doppelte
L bleibt als doppeltes F sichtbar, denn ein Quadrat benennt Buchstaben
nur um.

## Kein Schlüssel?

- [Ein Polybios-Quadrat mit Schlüssel knacken](/encoder/polybius/cryptanalysis):
  Ordne den häufigsten Paaren Buchstaben zu, dann füllt sich das
  Quadrat nach und nach
- [So funktioniert die Polybios-Chiffre](/encoder/polybius/learn),
  Zeile für Zeile
- [Die Geschichte der Polybios-Chiffre](/encoder/polybius/history),
  von griechischen Fackeln bis zu Gefängnismauern
- [Übungsaufgaben zur Polybios-Chiffre](/encoder/polybius/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls die Ziffern von
  einem anderen Verfahren stammen könnten
