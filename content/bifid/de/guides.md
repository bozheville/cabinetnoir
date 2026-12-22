# Bifid-Chiffre: Schritt-für-Schritt-Anleitungen

## Anleitung 1: deine erste Nachricht verschlüsseln

1. Gib `FLEE AT ONCE` in {{control:message-input}} ein.
2. Gib `DELASTELLE` in **Schlüsselwort** ein. Das Quadrat unter den
   Einstellungen beginnt jetzt mit `DELAS`, die doppelten Buchstaben
   sind weg.
3. Lass **Periode** auf 5. Der Geheimtext `TDAIFFIDSI` erscheint in
   {{control:output}}.
4. Sieh dir die Rechentabelle an. Unter F stehen Zeile `2` und Spalte
   `4`. Die quer gelesene Reihe `21 11 14 32 24` ergibt `T D A I F`.
5. Klicke auf {{control:swap}}. Das Werkzeug entschlüsselt jetzt, und
   `FLEEATONCE` kommt zurück.

## Anleitung 2: sehen, was die Periode bewirkt

1. Behalte Text und Schlüsselwort aus Anleitung 1, im Modus
   „Verschlüsseln“.
2. Stell **Periode** auf **Ganze Nachricht**. Der Geheimtext wird zu
   `TDEQTQBOSI`. Die ersten zwei Buchstaben bleiben gleich, der Rest
   ändert sich.
3. Stell **Periode** auf 4. Die Rechentabelle zeigt jetzt nur die
   ersten vier Buchstaben, `FLEE`.
4. Stell **Periode** auf 15. Der Text hat nur 10 Buchstaben, also ist
   das Ergebnis dasselbe wie bei **Ganze Nachricht**.
5. Entschlüssle `TDAIFFIDSI` mit Periode 4. Du bekommst `TALECPTOLW`.
   Beide Seiten müssen dieselbe Periode verwenden.

## Anleitung 3: einen Buchstaben ändern

1. Verschlüssle wieder `FLEEATONCE` mit `DELASTELLE` und Periode 5.
2. Ändere den vierten Buchstaben: Tippe `FLEDATONCE`. Die Ausgabe wird
   zu `TDAIAFIDSI`. Nur der fünfte Buchstabe hat sich geändert.
3. Ändere stattdessen den ersten Buchstaben: `ALEEATONCE`. Achte
   darauf, welche Buchstaben der Ausgabe sich ändern. Sie liegen alle
   im ersten Block.
4. Die Buchstaben im zweiten Block, `FIDSI`, ändern sich nie. Jeder
   Block wird für sich verschlüsselt.

## Anleitung 4: den Trifid-Würfel ausprobieren

1. Stell **Chiffre** auf **Trifid (3×3×3-Würfel)**. Aus dem Quadrat
   werden drei kleine Ebenen mit je neun Feldern.
2. Gib `FELIX` in **Schlüsselwort** und `FLEE AT ONCE` in
   {{control:message-input}} ein. Lass **Periode** auf 5.
3. Die Ausgabe ist `FFFJNVFWBV`. Die Rechentabelle hat jetzt drei
   Reihen: Ebene, Zeile und Spalte.
4. Der Würfel hat 27 Felder. J bekommt also ein eigenes Feld, und `+`
   ist das 27. Zeichen. Tippst du ein `J`, bleibt es nach dem
   Entschlüsseln ein `J`.
5. Klicke zur Kontrolle auf {{control:swap}}: `FLEEATONCE` kommt
   zurück.
