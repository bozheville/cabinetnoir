# So funktioniert die Freimaurer-Chiffre

## Die Idee in einem Satz

Die Freimaurer-Chiffre ist eine {{term:substitution}}, deren
Ersatzzeichen gar keine Buchstaben sind. Jeder Buchstabe wird zu einer
kleinen Zeichnung: einem Stück Gitter, mit oder ohne Punkt.

## Das Rezept

1. Zeichne vier Figuren: zwei Tic-Tac-Toe-Gitter (#) und zwei
   diagonale Kreuze (X).
2. Fülle das erste Gitter mit A–I und das zweite mit J–R. Setze S–V
   und W–Z auf die Arme der beiden Kreuze.
3. Die Punkte sind die zweite Hälfte des Geheimnisses. Das zweite
   Gitter und das zweite Kreuz tragen in jedem Feld einen Punkt. Ohne
   Punkt bedeutet dieselbe Form A, mit Punkt bedeutet sie J.
4. Zum Verschlüsseln ersetzt du jeden Buchstaben durch die Zeichnung
   seines Feldes. Zum Entschlüsseln liest du jedes Symbol und schreibst
   den Buchstaben auf, dessen Feld diese Form hat.

## Ein Rechenbeispiel

{{example:pigpen-basic}}

Jede Zeile stellt den Buchstaben neben die Zeichnung, zu der er wird.
S, der erste Buchstabe, liegt auf dem Kreuz ohne Punkt. Sein Symbol ist
eine V-Form: die beiden Striche des Kreuzes, die den oberen Arm
begrenzen. O, der fünfzehnte Buchstabe, liegt im Gitter mit Punkten.
Er hat dieselbe Randform wie F, an einer Seite offen, aber mit einem
Punkt darin.

## Warum die Formen so aussehen

Nichts davon lernst du auswendig, jedes Symbol wird *abgeleitet*. Der
Schlüssel unten ist das ganze Geheimnis: zwei Gitter, zwei Kreuze.
Jedes Symbol sind einfach die Wände eines Feldes dieser Figuren,
ausgeschnitten und allein gezeichnet:

{{glyphkey:pigpen}}

Der Punkt ist die einzige zusätzliche Marke. Er sagt nur eines:
*zweiter Satz*. Das Gitter mit Punkten enthält J–R, das Kreuz mit
Punkten W–Z. Nimm **H**: Es liegt im unteren mittleren Feld des ersten
Gitters. Sein Symbol sind also die Wände dieses Feldes, eine Decke und
zwei Seitenwände, unten offen.

{{glyphkey:pigpen-h}}

Ein Feld in der Mitte ist ein volles Kästchen, ein Eckfeld eine
L-Form, ein Randfeld an einer Seite offen. Darum lernt man die Chiffre
so leicht von Hand. Und darum ist sie auch so leicht zu knacken, wie
die Seite zum Knacken erklärt.

{{try:pigpen-basic}}
