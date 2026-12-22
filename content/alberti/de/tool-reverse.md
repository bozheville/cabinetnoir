# So entschlüsselst du die Alberti-Chiffre

Zum Entschlüsseln brauchst du die drei Einstellungen des Absenders:
Periode, Schrittweite und Startstellung der Scheibe. Das Werkzeug liest
jeden Kleinbuchstaben auf der inneren Scheibe und schreibt den
Buchstaben darüber auf. Dabei dreht es die Scheibe genau wie der
Absender. Ist eine Einstellung falsch, wird die Nachricht spätestens
ab der ersten Drehung zu Unsinn.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Richte die innere Scheibe wie der Absender aus, mit
  {{control:rotate-left}} und {{control:rotate-right}}. In der
  Standardstellung steht `m` unter `A`.
- Stelle {{control:increment}} und {{control:period}} auf die Werte
  des Absenders. Standard sind 3 und 2.
- Füge den Geheimtext genau so ein, wie er ankam. Leerzeichen und
  Groß- und Kleinschreibung bleiben erhalten, und jedes zusätzliche
  Zeichen zählt zur Periode. Ein einziges verirrtes Leerzeichen
  verschiebt jede Drehung danach.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`rfdugs&xft` mit Periode 2 und Schrittweite 3 ergibt `secretnote`.
Das `&` ist ein normales Feld der inneren Scheibe. Hier steht es für N.

Jede falsche Einstellung hinterlässt ihre eigene Spur. Mit
Schrittweite 2 kommt `sedsgxqr1l` heraus. Die ersten beiden Buchstaben
stimmen, denn die Scheibe hat sich noch nicht gedreht. Periode 3
ergibt `sefrizqr3i`. Ein Klick auf {{control:rotate-right}} verdirbt
alles von Anfang an: `rdbqdsmnsd`.

## Kein Schlüssel?

- [Eine Alberti-Chiffre ohne Schlüssel knacken](/encoder/alberti/cryptanalysis):
  Rate die Periode und löse dann jeden Teiltext mit
  {{term:frequency-analysis}}
- [So funktioniert die Alberti-Chiffre](/encoder/alberti/learn),
  Drehung für Drehung
- [Die Geschichte der Alberti-Chiffre](/encoder/alberti/history), von
  der Renaissance bis zu den Chiffriermaschinen
- [Übungsaufgaben zur Alberti-Chiffre](/encoder/alberti/practice) zum
  Entschlüsseln
