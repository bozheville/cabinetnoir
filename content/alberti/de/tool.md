# Die Alberti-Chiffre kurz erklärt

Die Alberti-Chiffre nutzt zwei Scheiben übereinander: einen festen
äußeren Ring mit Großbuchstaben und einen drehbaren inneren Ring mit
gemischten Kleinbuchstaben. Jeder äußere Buchstabe wird durch den
inneren Buchstaben darunter ersetzt. Von Zeit zu Zeit dreht man die
innere Scheibe, also wechselt die Substitution ständig. Leon Battista
Alberti beschrieb das Verfahren um 1467. Damit ist es die erste
belegte Chiffre, die man {{term:polyalphabetic}} nennt.

## So benutzt du das Werkzeug

- Tippe deine Nachricht in {{control:message-input}} ein. Das Ergebnis
  erscheint in {{control:output}}, in Kleinbuchstaben wie auf der
  inneren Scheibe.
- Die äußere Scheibe trägt 20 Buchstaben und die Ziffern 1–4:
  `ABCDEFGILMNOPQRSTVXZ1234`. H, J, K, U, W und Y fehlen darauf und
  fallen weg, ebenso Leerzeichen und Satzzeichen.
- Lege mit {{control:period}} fest, wie viele Buchstaben vor jeder
  Drehung verschlüsselt werden (Standard 2). Mit {{control:increment}}
  bestimmst du, wie weit die Scheibe sich dreht (Standard 3).
- Ändere die Startstellung mit {{control:rotate-left}} und
  {{control:rotate-right}}.
- Klicke auf {{control:swap}}, um zu entschlüsseln. Du brauchst
  dieselbe Periode, Schrittweite und Startstellung wie der Absender.

## Ein kurzes Beispiel

`SECRETNOTE` mit Periode 2 und Schrittweite 3 ergibt `rfdugs&xft`. S
und E werden mit der Scheibe in Startstellung gelesen, C und R nach der
ersten Drehung, und so weiter, alle zwei Buchstaben.

## Weiterlesen

Buchstaben an derselben Stelle jedes Abschnitts teilen sich eine
Substitution. Genau dort setzt der Codeknacker an.

- [So funktioniert die Alberti-Chiffre](/encoder/alberti/learn),
  Drehung für Drehung
- [Eine Alberti-Chiffre ohne Schlüssel knacken](/encoder/alberti/cryptanalysis)
- [Die Geschichte der Alberti-Chiffre](/encoder/alberti/history), von
  der Renaissance bis zu den Chiffriermaschinen
- [Übungsaufgaben zur Alberti-Chiffre](/encoder/alberti/practice)
