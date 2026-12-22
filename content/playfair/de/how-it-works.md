# So funktioniert die Playfair-Verschlüsselung

## Die Idee in einem Satz

Die Playfair-Verschlüsselung ist die erste praxistaugliche
Bigrammchiffre. Buchstaben reisen nicht mehr allein, sondern in Paaren
über ein 5×5-Quadrat aus Buchstaben. Ein solches Paar heißt
{{term:digraph}}. Ein einzelner Klartextbuchstabe bestimmt deshalb
nicht mehr einen einzelnen Geheimtextbuchstaben.

## Das Rezept

1. Schreibe das Schlüsselwort (ohne doppelte Buchstaben) und darunter
   den Rest des Alphabets. J fehlt dabei, es geht in I auf. Teile das
   Ganze in ein 5×5-Quadrat.
2. Zerlege die Nachricht in Paare. Ein solches Paar ist ein
   {{term:digraph}}. Stehen zwei gleiche Buchstaben in einem Paar,
   kommt ein X zwischen die Zwillinge. Bleibt am Ende ein Buchstabe
   übrig, bekommt er ein X dazu.
3. Suche für jedes Paar beide Buchstaben im Quadrat und wende die
   erste passende Regel an:
   - gleiche Zeile → jeder Buchstabe nimmt seinen rechten Nachbarn
     (am Rand geht es vorne weiter);
   - gleiche Spalte → jeder Buchstabe nimmt den darunter;
   - sonst → jeder Buchstabe nimmt die Ecke des Rechtecks, die in
     seiner eigenen Zeile und in der Spalte seines Partners liegt.
4. Schreibe das Ergebnis in Paaren.

## Ein Rechenbeispiel

{{example:playfair-basic}}

Das Quadrat aus dem Schlüsselwort PLAYFAIREXAMPLE beginnt mit
`PLAYF / IREXM / BCDGH …`. **HI** teilt weder Zeile noch Spalte. Jeder
Buchstabe springt also in die gegenüberliegende Ecke des Rechtecks:
**BM**. **DE** teilt eine Spalte, also rücken beide Buchstaben eine
Stelle nach unten: **OD**. Hier liegt der große Unterschied zu älteren
Chiffren. Derselbe Buchstabe wird je nach Partner anders verschlüsselt.

## Die Formel

Eine Formel wie bei der affinen Chiffre gibt es nicht, der Schlüssel
ist eine ganze Tabelle. Mathematisch ist das Verfahren eine
Substitution auf 600 möglichen Buchstabenpaaren (25 Buchstaben, ohne
die unmöglichen Doppel). Gesteuert wird sie durch Zeilen-, Spalten-
und Rechteckregeln. Alle verschieben Paare *innerhalb* des Quadrats
und vermischen nie Zeilen und Spalten.

## Entschlüsseln und seine Tücken

Beim Entschlüsseln läuft jede Regel rückwärts: links statt rechts,
oben statt unten, Ecken bleiben Ecken. Zwei Eigenheiten gehören fest
zum System. Ein I im Klartext steht immer auch dort, wo ein J
geschrieben wurde. Und jedes X ist mehrdeutig: Es kann ein echtes X
oder ein Füllbuchstabe sein. Beides nahm man im Feld in Kauf.
Telegrafisten lernten das Quadrat an einem Nachmittag und brauchten
nie eine Tabelle mit 26 Häufigkeiten.

{{try:playfair-basic}}
