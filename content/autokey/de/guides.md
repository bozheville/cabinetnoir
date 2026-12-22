# Autokey-Verschlüsselung: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Gib deine Nachricht in {{control:message-input}} ein.
2. Wähle einen kurzen Startschlüssel und trag ihn in {{control:key}}
   ein. Üblich sind vier bis sechs Buchstaben.
3. Prüfe den Modus: {{control:swap}} wechselt zwischen Verschlüsseln und
   Entschlüsseln. Die Kopfzeile zeigt den aktuellen Modus.
4. Das verschlüsselte Ergebnis zeigt {{control:output}}. Verschlüsselt
   werden nur Buchstaben, Leerzeichen und Satzzeichen fallen weg.
5. Sieh dir die Zeile mit dem Schlüsselstrom unter den Bedienelementen
   an. Die markierten Buchstaben sind dein {{term:primer}}. Jeder
   Buchstabe danach ist deine eigene Nachricht, die als Schlüssel
   zurückkommt.

## Eine erhaltene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein.
2. Trag den Startschlüssel des Absenders in {{control:key}} ein. Du
   brauchst genau den Startschlüssel, mit dem die Nachricht
   verschlüsselt wurde.
3. Klicke auf {{control:swap}}, um in den Entschlüsselungsmodus zu
   wechseln.
4. Die ursprüngliche Nachricht zeigt jetzt {{control:output}}. Die
   Zeile mit dem Schlüsselstrom baut sich aus dem zurückgewonnenen
   Klartext von selbst neu auf.

## Eine Nachricht ohne Schlüssel knacken

1. Öffne den Reiter „Kryptoanalyse“. Der geführte Knacker arbeitet mit
   einem verschobenen {{term:crib}}: Du rätst ein Wort, und der
   Schlüsseltrick der Chiffre entwirrt die Nachricht von selbst.
2. Schritt 1: Rate ein Wort, das wahrscheinlich im Klartext steht. Gib
   es in {{control:crib-input}} ein, die Hinweise der Aufgabe schlagen
   eins vor. {{control:primer-length}} Ist das Wort mindestens so lang
   wie der Startschlüssel, liegt alles offen. Ein kürzeres lässt dir ein
   paar Buchstaben übrig.
3. Schritt 2: {{control:offset-list}} An jeder Position ergibt sich ein
   Schlüsselstück. Bei Autokey ist dieses Stück früherer Klartext. Die
   lesbaren Positionen sind also die richtigen.
4. Schritt 3: Die Lage rollt sich ab. {{control:unroll-worksheet}} Die
   Klartextketten setzen sich darin in beide Richtungen fort, und am
   Anfang erscheint der Startschlüssel. {{control:primer-fill}}
5. Schritt 4: Prüfe den fertigen Startschlüssel und klicke dann auf
   {{control:use-this-key}}. Das Werkzeug entschlüsselt die Nachricht
   damit.
