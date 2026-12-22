# So funktioniert die Schlüsselwort-Chiffre

## Die Idee in einem Satz

Die Schlüsselwort-Chiffre ist eine {{term:substitution}}, deren
Geheimtextalphabet sich von selbst ergibt. Du schreibst zuerst das
Schlüsselwort, also den {{term:key}}, und dann die Buchstaben, die
darin fehlen. Das ganze Alphabet trägt so das Schlüsselwort in seiner
Form. Dieses Alphabet heißt {{term:cipher-alphabet}}.

## Das Rezept

1. Wähle ein Schlüsselwort, zum Beispiel `KRYPTOS`. Schreibe seine
   Buchstaben der Reihe nach und lass jede Wiederholung weg:
   `K R Y P T O S`.
2. Setze unter dem Klartextalphabet mit den restlichen Buchstaben in
   normaler Reihenfolge fort: `A B C D E F G H I J L M N Q U V W X Z`.
3. Beide Teile zusammen bilden das Geheimtextalphabet:
   `KRYPTOSABCDEFGHIJLMNQUVWXZ`.
4. Ersetze jeden Klartextbuchstaben durch den Geheimtextbuchstaben
   darunter: A wird K, B wird R, C wird Y. Zum Entschlüsseln liest du
   die Zeilen andersherum.

## Ein Rechenbeispiel

{{example:keyword-basic}}

Die mittlere Spalte zeigt, woher jeder Geheimtextbuchstabe stammt:
`K` markiert Buchstaben aus dem Schlüsselwort, `·` den normalen Rest
danach. In dieser Teilung steckt der ganze Trick. Und die ganze
Schwäche.

## Die Variante mit Fortsetzung

Manche Schlüsselwortalphabete beginnen nach dem Schlüsselwort nicht
wieder bei A. Sie zählen ab dem letzten Buchstaben des Schlüsselworts
weiter. Mit `KRYPTOS` ergibt das `KRYPTOSUVWXZABCDEFGHIJLMNQ`. Nach S
kommt U, denn T ist schon vergeben, dann V, W, X, Z und danach wieder
A, B, C… Das Werkzeug bietet beide Varianten über das Kästchen „Nach
dem Schlüsselwort fortsetzen“.

## Freie Alphabete

Jede Anordnung der 26 Buchstaben taugt als Geheimtextalphabet. Das
Schlüsselwort ist nur ein gut merkbarer Weg, eines aufzuschreiben. Der
Modus „Freies Alphabet“ nimmt jede Permutation an. Genau so etwas
liefert auch der Assistent der Kryptoanalyse: Ein gefundenes Alphabet
muss gar nicht aus einem Schlüsselwort stammen.

{{try:keyword-basic}}
