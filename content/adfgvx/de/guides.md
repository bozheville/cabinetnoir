# ADFGVX-Chiffre: Schritt-für-Schritt-Anleitungen

## Bevor du anfängst

Öffne das Werkzeug bei der ADFGVX-Chiffre. Neben der Variantenauswahl
stehen zwei Schlüsselfelder: der {{term:key}} für das Quadrat und der
Transpositionsschlüssel. Diese Anleitung geht eine ganze
Verschlüsselung mit den voreingestellten Beispielschlüsseln durch:
`NIGHT` für das Quadrat und `GERMAN` für die Transposition.

## Schritt 1: das Quadrat bei der Arbeit

Tippe eine kurze Nachricht, zum Beispiel `ATTACK AT 9 AM`, und sieh
auf die Ausgabe. Sie enthält nur die Buchstaben **A D F G V X**, und
zwar doppelt so viele Zeichen wie deine Nachricht. Jedes
Klartextzeichen wurde durch seine Zeile und Spalte im
{{term:polybius-square}} ersetzt. Ändere einen Buchstaben des
Quadratschlüssels, und alle Koordinaten ändern sich. Das Quadrat ist
die Hälfte der Chiffre, die man {{term:substitution}} nennt.

## Schritt 2: das Mischen bei der Arbeit

Ändere jetzt nur den Transpositionsschlüssel. Die Ausgabe behält
dieselben Zeichenzahlen, aber die Buchstaben springen umher. Die
fraktionierte Folge wurde in Spalten geschnitten und in
Schlüsselreihenfolge wieder ausgelesen. Das ist die Hälfte namens
{{term:transposition}}. Achte darauf, was keine Hälfte allein schafft:
Die Substitution glättet für sich nichts, und die Transposition hat
keine eigene Buchstabenstatistik. Die Stärke entsteht erst, wenn beide
übereinanderliegen.

## Schritt 3: im Werkzeug entschlüsseln

Wechsle auf „Entschlüsseln“, füge den Geheimtext ein und nutze
dieselben Schlüssel. Das Werkzeug baut das Gitter neu auf, liest es
zeilenweise zurück und schlägt die Koordinatenpaare im Quadrat nach.
Füllzeichen aus dem Gitter können bei kurzen Nachrichten ein oder zwei
überzählige Buchstaben am Ende ergeben. Das ist das aufgefüllte
Rechteck, kein Fehler.

## Schritt 4: die Variante ADFGX ausprobieren

Stell die Variante auf ADFGX. Das Quadrat verliert seine sechste
Zeile: keine Ziffern, und J wird zu I. Alles, was kein Buchstabe ist,
verschwindet aus der Ausgabe. Sonst bleibt der Ablauf gleich.

## Schritt 5: die Schlüssel einem Freund geben

Der ganze Geheimtext, beide Schlüssel und die Variante: Mehr brauchte
ein Empfänger 1918 nicht. Probiere die Übungsaufgaben, um zu sehen,
was ein Angreifer ohne Schlüssel ausrichten kann.
