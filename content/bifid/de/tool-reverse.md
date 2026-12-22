# So entschlüsselst du die Bifid-Chiffre

Um eine Bifid-Nachricht zu entschlüsseln, brauchst du zwei Dinge: das
Quadrat und die Periode. Das Werkzeug schreibt jeden
Geheimtextbuchstaben als seine Zeile und Spalte und legt die Zahlen in
eine Reihe. Dann teilt es diese Reihe wieder in zwei Hälften. Die
vordere Hälfte ergibt die Zeilen, die hintere die Spalten. Ein falsches
Quadrat oder eine falsche Periode ergibt eine Folge falscher
Buchstaben.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Stell **Chiffre** auf Bifid oder Trifid, wie beim Absender.
- Gib das **Schlüsselwort** des Absenders ein, oder lass es leer für
  das einfache Quadrat.
- Wähle dieselbe **Periode**. Jeder Block wird für sich
  zurückgerechnet, also muss die Blocklänge genau stimmen.
- Die Rechentabelle zeigt den ersten Block rückwärts: Die Buchstaben
  werden zu Zahlen, und die Zahlen werden senkrecht statt quer gelesen.
- J wurde vor dem Verschlüsseln als I gelesen, also kommt es als I
  zurück. Leerzeichen und Satzzeichen kommen nicht zurück.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

Füge `TDAIFFIDSI` mit dem Schlüsselwort `DELASTELLE` und der Periode 5
ein. Das Werkzeug liefert `FLEEATONCE`. Der erste Block, `TDAIF`, wird
zu den Zahlen `21 11 14 32 24`. Die ersten fünf Ziffern, `21111`, sind
die Zeilen von F, L, E, E und A.

Eine falsche Periode zerbricht die Blöcke. Mit Periode 4 ergibt
derselbe Text `TALECPTOLW`, und nichts darin liest sich wie Englisch.
Ein falsches Schlüsselwort wirkt genauso: `CASTLE` ergibt
`AQBITDOKDB`.

## Kein Schlüssel?

- [Eine Bifid-Chiffre ohne Schlüssel knacken](/encoder/bifid/cryptanalysis):
  Der Assistent findet die Periode über Buchstabenpaare und sucht dann
  das Quadrat
- [Die Bifid-Chiffre knacken](/encoder/bifid/learn#breaking-it): warum
  die Periode die Chiffre verrät
- [So funktioniert die Bifid-Chiffre](/encoder/bifid/learn), Block für
  Block
- [Übungsaufgaben zur Bifid-Chiffre](/encoder/bifid/practice) zum
  Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls du nicht sicher
  bist, ob der Text Bifid ist
