# Die VIC-Chiffre kurz erklärt

Die VIC-Chiffre ist ein sowjetisches Handverfahren aus dem Kalten
Krieg. KGB-Spione schickten damit in den 1950er-Jahren Nachrichten als
Gruppen aus fünf Ziffern. Das FBI fand 1953 eine solche Nachricht in
einem hohlen Nickel und konnte sie vier Jahre lang nicht lesen. Sie
gilt oft als die stärkste Chiffre, die je mit Bleistift und Papier
gerechnet wurde.

Du brauchst dafür vier kleine Geheimnisse: einen Merksatz, ein Datum,
eine persönliche Nummer und eine zufällige fünfstellige
{{term:keygroup}}. Einfache Rechnungen machen daraus ein
{{term:straddling-checkerboard}}, das Buchstaben in Ziffern umwandelt.
Dazu kommen zwei Schlüssel für die {{term:transposition}}, die diese
Ziffern durcheinanderwürfeln.

## So benutzt du das Werkzeug

- Gib deine Nachricht in {{control:message-input}} ein. Die
  Fünfergruppen erscheinen in {{control:output}}.
- Trage die vier Geheimnisse ein:
  - **Merksatz**: ein beliebiger Satz mit mindestens 20 Buchstaben.
  - **Datum**: Tag, Monat und Jahr, zum Beispiel `13/9/1959`.
  - **Persönliche Nr.**: eine Zahl von 1 bis 20.
  - **Schlüsselgruppe**: fünf Ziffern. Klicke auf **Neue
    Schlüsselgruppe würfeln**, um neue zu bekommen. Nimm für jede
    Nachricht eine neue Schlüsselgruppe, wie echte Agenten es taten.
- **Alphabet** wechselt zwischen einem lateinischen Brett
  (`AT ONE SIR`) und einem kyrillischen (`СНЕГОПА`, dem Brett von
  Häyhänen).
- Schalte **Schlüsselberechnung zeigen** ein, um jeden Schritt der
  Schlüsselberechnung zu sehen: die Zeilen A bis S des Rechenblatts,
  das Schachbrett und die Breite beider Tabellen. Jede Zeile hat einen
  Tooltip.
- **Nachricht halbieren** ist freiwillig. Das Werkzeug schneidet deine
  Nachricht an der Stelle aus **Schnitt bei** und vertauscht vor dem
  Verschlüsseln die beiden Hälften. Auch dein Empfänger muss diese
  Zahl kennen. Lass die Option beim ersten Versuch aus.
- Buchstaben, Ziffern und Punkte bleiben erhalten, alles andere fällt
  weg. Jede Ziffer steht dreimal zwischen zwei Zahlzeichen. So wird
  aus `0500` eine Folge von 12 Ziffern plus Zeichen.
- Das Werkzeug hängt eventuell bis zu sechs `X` an, damit sich die
  Zahl der Ziffern durch fünf teilen lässt. Beim Entschlüsseln
  ignorierst du sie einfach.
- Zum Entschlüsseln klickst du auf {{control:swap}}, fügst die Gruppen
  ein und gibst Merksatz, Datum und persönliche Nummer ein. Die
  Schlüsselgruppe tippst du nicht: Das Werkzeug findet sie in der
  Nachricht.

## Ein kurzes Beispiel

Nimm die Nachricht `ATTACKATDAWN. BY DAWN I MEAN 0500.` und diese
Geheimnisse: den Merksatz *Twas the night before Christmas*, das Datum
`13/9/1959`, die persönliche Nummer `6` und die Schlüsselgruppe
`72401`.

Das Schachbrett macht aus dem Text zuerst Ziffern:
`599569645966583387658866583376025380000555000000808782828282`. Dann
mischen zwei Transpositionen sie durch. Das Ergebnis hat 13 Gruppen.
Die Schlüsselgruppe `72401` steht darunter, fünf Gruppen vor dem Ende:

`36468 87820 86582 86639 59530 50098 00052 72401 86536 78885 50052
75803 60092`

## Weiterlesen

- [So funktioniert die VIC-Chiffre](/encoder/vic/learn): die
  Schlüsselberechnung, Zeile für Zeile
- [Schritt-für-Schritt-Anleitungen zur VIC-Chiffre](/encoder/vic/learn#guides):
  deine erste Nachricht ver- und entschlüsseln
- [Die VIC-Chiffre knacken](/encoder/vic/learn#breaking-it): warum das
  FBI sie nicht lesen konnte
- [Geschichte der VIC-Chiffre](/encoder/vic/history): der hohle
  Nickel, der übergelaufene Spion und die Verhaftung von Rudolf Abel
- [Aufgaben zur VIC-Chiffre](/encoder/vic/practice): echte
  Nachrichten selbst entschlüsseln
