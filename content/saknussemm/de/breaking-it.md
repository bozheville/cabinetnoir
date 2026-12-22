# Die Saknussemm-Chiffre knacken

Die Saknussemm-Chiffre wirkt undurchdringlich: rückwärts geschriebenes
Latein in Runengruppen. Tatsächlich ist sie die am leichtesten zu
knackende Transposition dieser Seite. Ihr ganzer Schlüsselraum besteht
aus zwei kleinen Zahlen.

## Die Schwäche: eine reine Transposition

Die Chiffre ersetzt keinen einzigen Buchstaben. Der {{term:ciphertext}}
ist immer ein Anagramm des {{term:plaintext}}. Geheim sind nur die
Leserichtung und die Form. Die Richtung ist rückwärts, aber Axels
Einfall probiert jeder Rätsellöser als Erstes. Die Form besteht aus
Buchstaben pro Gruppe und Gruppen pro Zeile. Beides liegt in einem
winzigen Raum: je ein Dutzend plausibler Werte, von Hand in Minuten
durchprobiert.

## Der Angriff: das Gitter anagrammieren

1. **Buchstaben zählen.** Kommt jeder Buchstabe der Sprache mit seiner
   normalen Häufigkeit vor, ist keine Substitution im Spiel. Erst das
   Profil, dann die Transposition. Auf dieser Seite meldet /identify
   genau das.
2. **Rückwärts lesen.** Dreh die ganze Buchstabenfolge um. Bei Latein,
   und bei jedem anderen Text, zeigt das Ende oft eine Unterschrift
   oder ein Schlüsselwort. Das legt die Richtung fest.
3. **Die Form durchprobieren.** Dreh die Folge um und probiere
   Gruppenzahlen, die den Text in gleich lange Zeilen teilen. Das
   Pergament zeigt 21 Gruppen, also 7 Buchstaben pro Gruppe und 3 pro
   Zeile. Die richtige Form ist die, deren Gruppen nebeneinander
   gelesen umgedrehtes Latein ergeben.
4. **Auf das Zeichen achten.** Richtig zusammengesetzte Zeilen lesen
   sich wie Sprache. Eine knapp falsche Form ergibt Rauschen. Über die
   Form hinaus gibt es keinen Schlüssel. Lesen sich die Zeilen, ist die
   Nachricht geknackt.

## Die einzige Aufgabe

{{challenge:saknussemm-parchment}}

## Warum es hier keinen Knacker gibt

Die geführten Knacker dieser Seite durchsuchen Schlüsselräume, bei
denen sich Führung lohnt: Alphabete, Scheiben, Spaltenfolgen. Der
ganze Schlüsselraum der Saknussemm-Chiffre ist ein Paar kleiner
ganzer Zahlen. Das probierst du mit den Formauswahlen von Hand durch.
Die einzige Übungsaufgabe ist ein Text, den jeder Leser des Romans
schon besitzt. Ein Knacker würde nur das Durchprobieren automatisieren.
Das Pergament verdient Handarbeit.

## Was die Saknussemm-Chiffre lehrt

Vernes Professor hält die Runen tagelang geheim und scheitert dann am
einfachsten Trick überhaupt: rückwärts lesen. Die Chiffre ist eine
Lektion in Bescheidenheit. Sicherheit, die darauf beruht, dass der
Gegner nicht die zweite naheliegende Idee ausprobiert, ist keine
Sicherheit.
