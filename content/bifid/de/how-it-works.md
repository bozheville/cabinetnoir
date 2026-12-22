# So funktioniert die Bifid-Chiffre

## Die Idee in Kürze

Bifid macht aus jedem Buchstaben zwei Zahlen: seine Zeile und seine
Spalte im {{term:polybius-square}}. Innerhalb jedes Abschnitts schreibt
sie erst alle Zeilen und danach alle Spalten. Dann liest sie diese
Reihe wieder in Paaren. Jedes Paar bezeichnet einen neuen Buchstaben
im selben Quadrat. Einen solchen Abschnitt nennt man
{{term:block}}.

## Das Rezept

1. **Das Quadrat bauen.** Schreib das Schlüsselwort ohne doppelte
   Buchstaben in ein 5×5-Gitter, dann den Rest des Alphabets. I und J
   teilen sich ein Feld. Mit `DELASTELLE` lauten die Zeilen
   `DELAS TBCFG HIKMN OPQRU VWXYZ`.
2. **Die Nachricht in Blöcke schneiden.** Die Blocklänge heißt
   {{term:period}}. `FLEEATONCE` ergibt mit Periode 5 die Blöcke
   `FLEEA` und `TONCE`. Der letzte Block darf kürzer sein.
3. **Die Koordinaten unter jeden Buchstaben schreiben.** F steht in
   Zeile 2, Spalte 4. Für `FLEEA` sind die Zeilen `2 1 1 1 1` und die
   Spalten `4 3 2 2 4`.
4. **Quer lesen.** Setz die Zeilenreihe und die Spaltenreihe
   hintereinander: `2111143224`. Dieser Schritt ist die
   {{term:fractionation}}. Jeder Buchstabe ist jetzt geteilt, und seine
   zwei Hälften stehen an verschiedenen Stellen.
5. **In Paare umgruppieren.** `21 11 14 32 24`. Jedes Paar ist wieder
   eine Zeile und eine Spalte, bezeichnet also einen Buchstaben:
   `T D A I F`.
6. **Für jeden Block wiederholen.** `TONCE` wird zu `FIDSI`, also
   lautet der Geheimtext `TDAIFFIDSI`.

## Ein Rechenbeispiel

{{example:bifid-basic}}

Jede Zeile ist ein Klartextbuchstabe. Die zweite Spalte zeigt seine
eigene Zeile und Spalte. Die dritte Spalte ist das quer gelesene Paar
an derselben Position, die letzte der Buchstabe, den dieses Paar
bezeichnet. Im ersten Block ergibt F `24`, aber das erste quer
gelesene Paar ist `21`: die Zeilen von F und L zusammen.

## So funktioniert die Entschlüsselung

Die Entschlüsselung läuft das Rezept rückwärts, Block für Block.
Schreib jeden Geheimtextbuchstaben als seine zwei Zahlen in eine
Reihe. Teile die Reihe in der Mitte: Die erste Hälfte enthält die
Zeilen, die zweite die Spalten. Lies sie paarweise untereinander, und
die Klartextbuchstaben kommen zurück.

{{try:bifid-basic}}

## Trifid: dieselbe Idee im Würfel

Die {{term:trifid}} nutzt einen 3×3×3-Würfel aus 27 Zeichen: den 26
Buchstaben und `+`. Jeder Buchstabe bekommt drei Zahlen, seine Ebene,
Zeile und Spalte, jede von 1 bis 3. Der Block wird in drei Reihen
geschrieben, quer gelesen und in Dreiergruppen umgruppiert. Stell
**Chiffre** im Werkzeug auf Trifid, um den Würfel zu sehen.

## Warum die Periode zählt

Ein geänderter Buchstabe ändert nur seinen eigenen Block. `FLEEATONCE`
und `FLEDATONCE` unterscheiden sich im vierten Buchstaben. Ihre
Geheimtexte `TDAIFFIDSI` und `TDAIAFIDSI` unterscheiden sich an einer
Stelle. Innerhalb eines Blocks entstehen aber Buchstaben im Abstand
von etwa einem halben Block aus demselben Klartextpaar. Diese
Verbindung ist die Schwachstelle, die der
[Bifid-Knacker](/encoder/bifid/cryptanalysis) nutzt.
