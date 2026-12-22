# Die Polybios-Chiffre knacken

Für diese Chiffre gibt es einen Reiter „Kryptoanalyse“. Er findet das
Schlüsselwort des Quadrats aber erst, wenn du die Paare schon hast: Er
ist ein Substitutionsknacker im Gewand eines Quadrats. Diese Seite
zeigt, wie du auch ohne ihn ans Ziel kommst.

{{challenge:polybius-easy-1}}

## Das Quadrat ist eine Substitution im Gewand eines Gitters

Jeder Klartextbuchstabe wird immer zum selben Zeichen. `E` ist im
einfachen Quadrat immer `15`, egal was davor oder danach steht.
Verwandelst du die Paare zurück in Buchstaben, bleibt eine gewöhnliche
{{term:substitution}}. Wie man genau diese Chiffre Schritt für Schritt
knackt, zeigt die Seite zur Schlüsselwort-Chiffre.

## Der Einstieg: die Häufigkeit der Paare

1. Zähle die Paare im Geheimtext. Im einfachen Quadrat ist das
   häufigste Paar E (`15`), dann folgen T (`44`), A (`11`) und O
   (`34`). Das ist die übliche englische Reihenfolge, nur in Zahlen.
2. Ordne den häufigen Paaren mögliche Buchstaben zu. Das ist genau der
   Schritt {{term:frequency-analysis}} im Knacker der
   Schlüsselwort-Chiffre.
3. Hat das Quadrat einen Schlüssel, *ist* die Zuordnung das Quadrat.
   Findest du genug Buchstaben, füllt sich das Gitter von selbst. Dann
   zeigt sich das Schlüsselwort wie im Knacker der
   Schlüsselwort-Chiffre.

## Probier es in der App

Nimm einen Polybios-Geheimtext mit Schlüsselquadrat. Schreib jedes Paar
als seinen Buchstaben im einfachen Quadrat um, oder als irgendein
festes Ersatzzeichen. Füge das Ergebnis in den Knacker der
**Schlüsselwort-Chiffre** ein, und die Zuordnungstafel erledigt den
Rest. Die Koordinaten ändern das Kostüm, nicht die Schwächen: Eine
monoalphabetische Chiffre bleibt monoalphabetisch, ob ihre Zeichen
Buchstaben oder Zahlen sind.

## Wo das Quadrat gefährlich wird

Allein ist das Quadrat trivial. Kombiniert mit Fraktionierung und
Transposition wie bei ADFGVX wird es stärker. Dasselbe gilt mit einem
periodischen Zahlenschlüssel wie bei der Nihilisten-Chiffre. Dann
tragen dieselben 25 Felder viel härtere Systeme. Darum gibt es diese
Seite: Sie erklärt die Idee der Koordinaten einmal sauber, bevor die
schwereren Chiffren sie übernehmen.
