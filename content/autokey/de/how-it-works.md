# So funktioniert die Autokey-Verschlüsselung

## Die Idee in einem Satz

Die Autokey-Verschlüsselung ist das, was die „Vigenère-Verschlüsselung“
1586 wirklich war: eine Chiffre nach Vigenère-Art, deren {{term:key}}
aus der Nachricht selbst wächst. Sie beginnt mit einem kurzen
Startschlüssel, etwa `QUEEN`. Nach diesen fünf Buchstaben setzt sich der
Schlüsselstrom mit dem Klartext fort, den du schon geschrieben hast. Der
Schlüssel speist sich aus sich selbst. Dafür steht das *Auto* in
Autokey.

## Das Rezept

1. Schreib deine Nachricht auf und behalte nur die Buchstaben.
2. Wähle einen Startschlüssel: ein kurzes Schlüsselwort, meist viel
   kürzer als die Nachricht.
3. Bilde den {{term:keystream}}: zuerst den Startschlüssel, dahinter
   deinen eigenen Klartext.
4. Addiere wie bei Vigenère: Jeder Klartextbuchstabe plus der
   Buchstabe des Schlüsselstroms darüber ergibt den
   {{term:ciphertext}}. Reicht das {{term:alphabet}} nicht, geht es
   vorn weiter.

## Ein Rechenbeispiel

{{example:autokey-basic}}

Achte auf die Spalte mit dem Schlüsselstrom: `QUEENLY` ist nach sieben
Buchstaben aufgebraucht. Ab dann ist jeder Schlüsselbuchstabe einfach
der Buchstabe der Nachricht, der eine Startschlüssellänge früher steht.
Das Werkzeug zeigt das live: Die Zeile mit dem Schlüsselstrom unter der
Eingabe wächst mit deinem Text, der Teil mit dem Startschlüssel ist
markiert.

## Die Formel

Mit A=0 … Z=25 und dem Schlüsselstrom K aus Startschlüssel und Klartext
gilt:

```
cipher = (plain + key) mod 26
key[i] = primer[i]                  for i < primer length
key[i] = plain[i − primer length]   after that
```

Die Entschlüsselung geht denselben Schlüsselstrom entlang. Du gewinnst
den Klartext Buchstabe für Buchstabe zurück. Jeder zurückgewonnene
Buchstabe wird eine Startschlüssellänge später zum Schlüssel. Deshalb
ist der Startschlüssel das ganze Geheimnis: Alles andere ergibt sich
von selbst.

## Was sie bringt und was sie kostet

Der Schlüsselstrom wiederholt keine feste Periode. Damit verschwinden
die periodischen Spuren von Vigenère: wiederholte Folgen und der
Anstieg des {{term:index-of-coincidence}} in den Teiltexten. Die
Chiffre widersteht dem klassischen Angriff aus dem 19. Jahrhundert.

Der Preis ist ihre Anfälligkeit. Jeder Fehler im Geheimtext wandert
durch alle späteren Schlüsselbuchstaben. Außerdem hängt alles an einem
kurzen Geheimnis. Errät ein Angreifer Klartext, *sind* die geratenen
Buchstaben Schlüsselmaterial und entschlüsseln den Rest der Nachricht.
Dafür schiebt er ein geratenes Wort am Text entlang. So ein Wort heißt
{{term:crib}}. Genau das macht
der geführte Knacker des Werkzeugs zusammen mit dir.
