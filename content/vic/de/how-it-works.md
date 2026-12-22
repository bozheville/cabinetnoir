# So funktioniert die VIC-Chiffre

## Die Idee in Kürze

Die VIC-Chiffre macht aus vier kleinen Geheimnissen einen großen
Schlüssel. Die Geheimnisse sind ein Merksatz, ein Datum, eine
persönliche Nummer und eine zufällige fünfstellige
{{term:keygroup}}. Einfache Rechnungen bauen daraus ein
{{term:straddling-checkerboard}} und zwei Schlüssel für die
{{term:transposition}}.

Das Schachbrett wandelt Buchstaben in Ziffern um. Die beiden
Transpositionen mischen diese Ziffern dann zweimal. Jede Nachricht
bekommt eine neue Schlüsselgruppe. Also bekommt jede Nachricht auch
einen neuen Schlüssel.

## Die fünf Stufen

1. **Den Schlüssel bauen.** Das ist der lange Teil. Er läuft auf
   einem Rechenblatt mit den Zeilen A bis S (die Namen stammen von
   David Kahn).
   - Ziehe die ersten fünf Ziffern des Datums Ziffer für Ziffer von
     der Schlüsselgruppe ab, ohne zu borgen (Zeile C).
   - Verlängere das Ergebnis auf zehn Ziffern. Das Verfahren heißt
     {{term:chain-addition}}: Jede neue Ziffer ist die Summe zweier
     Nachbarn, und nur die letzte Stelle zählt (Zeile F1).
   - Nimm die ersten 20 Buchstaben des Merksatzes. Nummeriere jede
     Hälfte in alphabetischer Reihenfolge. Das nennt man
     {{term:sequencing}} (Zeilen E1 und E2).
   - Verrechne diese Zeilen miteinander (Zeilen G und H). Dann folgen
     per Kettenaddition 50 weitere Ziffern (Zeilen K bis P).
   - Aus diesem Block liest du drei Schlüssel ab: Zeile Q für die
     erste Tabelle, Zeile R für die zweite und Zeile S für das
     Schachbrett.

   Schalte im Werkzeug **Schlüsselberechnung zeigen** ein. Dann siehst
   du jede Zeile entstehen. Jede hat einen Tooltip, der erklärt, wie
   sie berechnet wurde.
2. **Buchstaben in Ziffern umwandeln.** Die obere Zeile des
   Schachbretts enthält acht häufige Buchstaben, auf dem lateinischen
   Brett `AT ONE SIR`. Jeder davon wird zu einer Ziffer. Die zwei
   leeren Felder dieser Zeile beschriften zwei weitere Zeilen. Dort
   stehen alle übrigen Buchstaben, der Punkt und ein Zahlzeichen `/`.
   Sie bekommen je zwei Ziffern. Zahlen stehen zwischen zwei
   `/`-Zeichen, und jede Ziffer wird dreimal geschrieben.
3. **Die Ziffern zum ersten Mal mischen.** Schreibe die Ziffern
   zeilenweise unter Zeile Q, eine Ziffer pro Spalte. Lies sie dann
   Spalte für Spalte aus, in der Reihenfolge der Zahlen in Zeile Q.
   Die Breite der Tabelle hängt von der persönlichen Nummer ab.
4. **Noch einmal mischen, mit Fallen.** Wiederhole das mit Zeile R,
   diesmal als {{term:disrupted-transposition}}. Einige Felder bilden
   Dreiecke, die erst ganz am Schluss gefüllt werden. Diese Dreiecke
   zerstören das regelmäßige Spaltenmuster, nach dem ein
   Codeknacker suchen würde.
5. **Die Schlüsselgruppe verstecken.** Teile die Ziffern in
   Fünfergruppen. Dann setze die Schlüsselgruppe in die Nachricht ein.
   Die sechste Ziffer des Datums sagt, wo: so viele Gruppen vor dem
   Ende. Die Schlüsselgruppe reist offen mit. Ohne die anderen drei
   Geheimnisse nützt sie aber nichts.

## Ein Rechenbeispiel

{{example:vic-basic}}

Das sind die Geheimnisse aus dem Wikipedia-Beispiel: der Merksatz
*Twas the night before Christmas*, das Datum `13/9/1959`, die
persönliche Nummer `6` und die Schlüsselgruppe `72401`. Die Tabelle
zeigt jede Zeile des Rechenblatts, von der Schlüsselgruppe bis zu
Zeile S, `5961328470`. Zeile S wird zur Kopfzeile des Schachbretts.
Die leeren Felder stehen über `6` und `8`. Diese beiden Ziffern
beschriften also die unteren Zeilen.

Die beiden Tabellen sind 13 und 6 Spalten breit. Die Ziffern des
Datums lauten `1391959`, die sechste Ziffer ist also `5`. Die
Schlüsselgruppe steht damit fünf Gruppen vor dem Ende.

{{try:vic-basic}}

## So funktioniert das Entschlüsseln

Der Empfänger kennt Merksatz, Datum und persönliche Nummer. Die
sechste Ziffer des Datums verrät ihm, wo die Schlüsselgruppe steht.
Also holt er sie zuerst aus der Nachricht. Mit allen vier Geheimnissen
baut er dasselbe Rechenblatt nach.

Dann macht er jede Stufe in umgekehrter Reihenfolge rückgängig: erst
die zweite Tabelle, dann die erste und zuletzt das Schachbrett. Wurde
die Nachricht halbiert, tauscht er die Hälften zurück. Ein paar `X`
am Ende sind Füllung und fallen weg.

## Warum der Geheimtext nichts verrät

Die meisten klassischen Chiffren hinterlassen Spuren. Ein sich
wiederholender Schlüssel zeigt sich als Muster alle paar Buchstaben.
Eine einfache Transposition behält die Buchstabenhäufigkeiten der
Sprache. Die VIC-Chiffre verbirgt beides.

Das Schachbrett macht aus Buchstaben Ziffernfolgen unterschiedlicher
Länge, also verschwimmen die Häufigkeiten. Zwei Transpositionen
hintereinander, eine davon mit Fallen, löschen die Reihenfolge aus.
Und weil jede Nachricht ihre eigene Schlüsselgruppe hat, teilen keine
zwei Nachrichten einen Schlüssel. Ein Codeknacker hat nichts zum
Vergleichen. Darum hat diese Seite keinen Knacker für VIC.
