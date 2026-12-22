# Beaufort-Chiffre: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Gib deine Nachricht in {{control:message-input}} ein.
2. Wähle ein beliebiges Wort als Geheimnis und trag es in
   {{control:key}} ein. Längere Schlüssel sind schwerer zu knacken.
3. Prüfe den Modus: {{control:swap}} wechselt zwischen Verschlüsseln und
   Entschlüsseln. Die Kopfzeile zeigt den aktuellen Modus.
4. {{control:variant-select}} Das klassische Beaufort ist
   selbstinvers: Derselbe Modus gilt für beide Richtungen.
5. Das verschlüsselte Ergebnis zeigt {{control:output}}. Verschlüsselt
   werden nur Buchstaben, Leerzeichen und Satzzeichen fallen weg.
6. Sieh dir die {{term:tabula-recta}} unter den Bedienelementen an. Die
   markierte Zelle ist genau die Kreuzung aus Zeile und Spalte, die dein
   erster Buchstabe nachschlägt.

## Eine erhaltene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein.
2. Trag den Schlüssel des Absenders in {{control:key}} ein. Du brauchst
   genau den Schlüssel, mit dem die Nachricht verschlüsselt wurde.
3. Klassisches Beaufort braucht keinen Moduswechsel: Das Kryptogramm mit
   demselben Schlüssel zu verschlüsseln *heißt*, es zu entschlüsseln.
   Hat der Absender die Variante benutzt, klicke stattdessen auf
   {{control:swap}}.
4. Die ursprüngliche Nachricht zeigt jetzt {{control:output}}.

## Eine Nachricht ohne Schlüssel knacken

1. Öffne den Reiter „Kryptoanalyse“. Der geführte Knacker geht dieselben
   Schritte wie der für Vigenère, mit einem Unterschied: Jeder Teiltext
   wird mit einer *gespiegelten* Häufigkeitskurve verglichen, weil
   Beaufort andersherum abzieht.
2. Schritt 1, die Schlüssellänge: Wiederholte Folgen im Text sind
   markiert. Sieh dir {{control:key-length-cards}} an und wähle die
   Karte mit der höchsten Sicherheit. Falsch geraten? Geh zurück und
   probier eine andere.
3. Schritt 2, das Alphabet: Der Knacker prüft, ob das Alphabet in
   {{control:alphabet}} jeden Teiltext erklärt. Passt es, behalte es.
   Passt es nicht, hat der Absender ein gemischtes Alphabet benutzt.
   Dann wähle „Rekonstruieren“ über {{control:alphabet-mode}}.
4. Schritt 3, das Alphabet rekonstruieren (nur in diesem Fall): Wähle
   zwei Teiltexte über {{control:column-pair}}. Nutze dann
   {{control:link-board}}: Klicke einen Buchstaben des ersten Teiltexts
   an und den Buchstaben des zweiten, der für denselben
   Klartextbuchstaben steht. Die Verknüpfungen füllen
   {{control:alphabet-ring}}. Eine widersprüchliche Verknüpfung wird rot
   markiert. Beobachte, wie {{control:merged-ic}} in Richtung Englisch
   steigt. Seltene Buchstaben platzierst du von Hand über
   {{control:loose-letters}}.
5. Schritt 4, die Schlüsselbuchstaben: Wähle über
   {{control:slice-tabs}} einen Teiltext nach dem anderen. Klicke auf
   {{control:chart-arrows}}, bis die Übereinstimmung am höchsten ist.
   Die gefundenen Buchstaben sammelt {{control:key-strip}}. Du kommst
   nicht weiter? Gib ein geratenes Wort in {{control:crib-input}} ein.
   Es kann mehrere Buchstaben auf einmal verraten.
6. Schritt 5, den fertigen Schlüssel prüfen: Korrigiere einzelne
   Buchstaben direkt in der Schlüsselleiste. Klicke dann auf
   {{control:use-this-key}}.
7. Das Werkzeug entschlüsselt die Nachricht mit deinem Schlüssel.
