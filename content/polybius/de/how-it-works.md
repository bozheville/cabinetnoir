# So funktioniert die Polybios-Chiffre

## Die Idee in einem Satz

Die Polybios-Chiffre macht aus jedem Buchstaben ein **Zahlenpaar**:
Zeile und Spalte in einem 5×5-Quadrat. So wird die Nachricht zu einer
Folge von Koordinaten, die ohne das Quadrat nichts verrät.

## Das Rezept

1. Zeichne ein 5×5-Quadrat und fülle es mit dem Alphabet. Es passen
   nur 25 Buchstaben hinein, also teilen sich I und J ein Feld.
2. Nummeriere Zeilen und Spalten von 1 bis 5. Jeder Buchstabe hat
   jetzt eine Adresse: `A` ist `11`, `B` ist `12`, `Z` ist `55`.
3. Zum Verschlüsseln ersetzt du jeden Buchstaben durch sein Paar:
   `ATTACK` wird zu `11 44 44 11 13 25`.
4. Zum Entschlüsseln teilst du die Ziffernfolge in Paare und schlägst
   jedes im Quadrat nach. Das Paar nennt Zeile und Spalte des
   Buchstabens.

## Ein Rechenbeispiel

{{example:polybius-basic}}

Jede Zeile gehört zu einem Klartextbuchstaben. Sie zeigt seine
Koordinaten und wie die Folge der Paare wächst. Achte auf die Form:
zwei Ziffern pro Buchstabe, nur die Ziffern 1 bis 5. Das ist der ganze
Fingerabdruck dieser Chiffre.

## Das Quadrat mit Schlüssel

Füllst du das Quadrat zuerst mit einem {{term:key}}, ändert sich die
Zuordnung vollständig. Mit dem Schlüsselwort `SPARTAN` beginnt das
Quadrat mit `S P A R T N…`. Erst kommen die Buchstaben des
Schlüsselworts ohne Wiederholung, dann der Rest des Alphabets der
Reihe nach.

{{example:polybius-keyed}}

Die Paare zeigen jetzt auf andere Buchstaben als im einfachen Quadrat.
Wer das einfache Quadrat annimmt, liest nur Kauderwelsch. Das
gemeinsame Feld für I und J bleibt: Das Quadrat enthält immer 25
Buchstaben.

## Warum das eine verkleidete Substitution ist

Nimm das Quadrat weg, und nichts hat sich bewegt. Jeder
Klartextbuchstabe steht immer für dasselbe Zeichen. Die Koordinaten
sind nur ein Alphabet aus Zahlen. Das Verfahren heißt deshalb
{{term:substitution}}, nicht Transposition. Darum trägt der Geheimtext
die typischen Spuren einer Substitution: Das häufigste Paar ist der
häufigste Buchstabe E, verkleidet als `15`, die Nummer seines Felds.

{{try:polybius-basic}}
