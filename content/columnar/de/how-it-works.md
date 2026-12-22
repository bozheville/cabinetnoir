# So funktioniert die Spaltentransposition

## Die Idee in einem Satz

Die Spaltentransposition ist eine {{term:transposition}}: Jeder
Buchstabe bleibt, was er ist, und wechselt nur den Platz. Das
Schlüsselwort legt fest, wie die Plätze gemischt werden. Du schreibst
die Nachricht zeilenweise in ein Gitter und liest die Spalten in der
Reihenfolge aus, die das Schlüsselwort vorgibt.

## Das Rezept

1. Wähle ein Schlüsselwort, zum Beispiel `SUN`. Seine Buchstaben,
   alphabetisch sortiert (N, S, U), bestimmen die
   {{term:column-order}}: Zuerst wird die Spalte unter N gelesen, dann
   S, dann U.
2. Schreibe den Klartext zeilenweise unter das Schlüsselwort, einen
   Buchstaben pro Feld:
   `ATT / ACK / ATD / AWN`.
3. Lies die Spalten in der Reihenfolge des Schlüsselworts von oben nach
   unten: Die N-Spalte ergibt `TKDN`, die S-Spalte `AAAA`, die U-Spalte
   `TCTW`.
4. Der Geheimtext sind die Spalten hintereinander: `TKDNAAAATCTW`. Zum
   Entschlüsseln baust du das Gitter genauso wieder auf und liest es
   zeilenweise.

## Ein Rechenbeispiel

{{example:columnar-basic}}

Jede Zeile verfolgt einen Klartextbuchstaben. Sie zeigt, in welche
Spalte des Gitters er geschrieben wurde und an welcher Stelle des
Geheimtexts er landet. Die Buchstaben ändern sich nie, A bleibt A. Ohne
das Schlüsselwort ist ihre Reihenfolge aber nicht wiederzuerkennen.

## Auffüllen und die unvollständige letzte Zeile

Füllt die Nachricht die letzte Zeile nicht ganz, hat der Absender zwei
Möglichkeiten. Er kann das Gitter mit einem Füllbuchstaben ergänzen
(das Werkzeug nimmt `X`). Dann ist das Rechteck regelmäßig: Jede Spalte
ist gleich lang, und die Länge des Geheimtexts verrät die möglichen
Spaltenzahlen. Oder er lässt die letzte Zeile unvollständig. Das Gitter
bleibt dann unregelmäßig und ist etwas schwerer zu analysieren. So
arbeitete man klassisch von Hand. Das Werkzeug bietet beides an.

## Doppelte Transposition

Du kannst das Ergebnis ein zweites Mal mit einem anderen Schlüsselwort
verschlüsseln. Diese klassische *doppelte Transposition* zerschlägt die
einfache Spaltenstruktur. Die Schwäche der einfachen Transposition, die
du weiter unten ausnutzt, verschwindet damit weitgehend. Deshalb
transponierten ernsthafte Anwender immer zweimal, von den Armeen des
Ersten Weltkriegs bis zur SOE.
