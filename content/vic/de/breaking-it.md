# Die VIC-Chiffre knacken

Niemand hat die VIC-Chiffre je durch Kryptoanalyse geknackt. Die
Nachricht aus dem hohlen Nickel blieb von 1953 bis 1957 ungelesen.
Das FBI las sie erst, als Reino Häyhänen überlief, der Spion, für den
sie bestimmt war. Er übergab seine Schlüssel. Diese Seite erklärt,
warum die Experten scheiterten und was ein Angriff heute kosten würde.

{{challenge:vic-easy-1}}

## Warum FBI und NSA sie nicht lesen konnten

Codeknacker suchen nach Mustern: einem Schlüssel, der sich
wiederholt, einem Gitter fester Größe, Buchstaben, die zu oft
vorkommen. Die VIC-Chiffre wurde so gebaut, dass sie keines davon
hinterlässt.

1. **Der Schlüssel wiederholt sich nie.** Jede Nachricht hat ihre
   eigene Schlüsselgruppe, und der ganze Schlüssel wächst aus ihr.
   Zwei Nachrichten teilen also nie einen Schlüssel. Es gibt nichts,
   was man nebeneinanderlegen und vergleichen könnte.
2. **Buchstaben verstecken sich in Ziffern.** Das Schachbrett gibt
   häufigen Buchstaben eine Ziffer und seltenen zwei. Der Geheimtext
   ist nur ein Strom aus Ziffern. Buchstaben lassen sich so nicht wie
   gewohnt zählen.
3. **Mehrere Schlösser hintereinander.** Nach dem Schachbrett folgen
   zwei Transpositionen, die zweite mit Fallen. Ihre Breiten stammen
   aus Geheimnissen, die der Angreifer nicht hat. Wer ein Schloss
   öffnet, findet die Nachricht trotzdem noch verschlossen.
4. **Eine Nachricht, kein Verfahren.** 1953 hatte das FBI eine
   einzige Nachricht und keine Ahnung, wie das System funktionierte.
   Jeder klassische Angriff braucht mehr als das.

David Kahn fasste es 1961 zusammen: Theoretisch sei die Chiffre nicht
unknackbar. Aber sie sei „praktisch unknackbar ohne Vorwissen über das
System und auf Grundlage einer einzigen Nachricht“.

## Wie die Nachricht schließlich gelesen wurde

Es brauchte einen Menschen, keine Formel. Im Mai 1957 wurde Häyhänen
nach Moskau zurückbeordert. Stattdessen ging er in die US-Botschaft
in Paris und bat um Asyl. Er erklärte dem FBI das System und gab ihm
seinen Merksatz, sein Datum und seine persönliche Nummer. Damit ließ
sich die Nickel-Nachricht in wenigen Wochen öffnen.

Er führte das FBI auch zu seinem Chef Rudolf Abel. Abel wurde im Juni
1957 in New York verhaftet. Die stärkste Chiffre ihrer Zeit fiel
durch die älteste Schwäche überhaupt: die Menschen, die sie benutzen.

## Was ein Angriff heute kosten würde

Angenommen, du weißt genau, wie die VIC-Chiffre funktioniert. Du
brauchst trotzdem die Geheimnisse. Die meisten fließen in eine
zehnstellige Zeile des Rechenblatts, Zeile H. Rechne die sechste
Ziffer des Datums und die persönliche Nummer dazu. Dann ist der
Schlüssel etwa 38 Bit wert, rund 300 Milliarden Möglichkeiten.

Ein moderner Computer probiert sie alle in weniger als einem Tag
durch. Gegen Computer ist VIC also nicht sicher. Doch dieser Angriff
braucht drei Dinge, die 1953 niemand hatte: Wissen über das
Verfahren, einen sauberen Geheimtext und viel Rechenleistung. Gegen
einen Menschen mit Bleistift und Papier hielt VIC stand.

## Warum diese Seite keinen VIC-Knacker hat

Jeder Knacker auf dieser Seite folgt einer Schwäche: einem
Schlüssel, der sich wiederholt, einem festen Gitter, einem Buchstaben,
der nicht auf sich selbst abgebildet werden kann. Die VIC-Chiffre hat
keine solche Schwäche. Ein Schritt-für-Schritt-Werkzeug hätte also
nichts zu zeigen.

Schalte stattdessen im
[Werkzeug zur VIC-Chiffre](/encoder/vic/direct)
**Schlüsselberechnung zeigen** ein. Dort siehst du Zeile für Zeile
jeden Schritt, den das FBI nicht umkehren konnte.

## Kurz gesagt

Die VIC-Chiffre war der Höhepunkt der Handverfahren. Sie verband eine
Substitution, zwei Transpositionen und einen neuen Schlüssel für jede
Nachricht. Zu ihrer Zeit hat sie niemand geknackt. Gelesen wurde sie
nur, weil ein Überläufer die Schlüssel übergab.
