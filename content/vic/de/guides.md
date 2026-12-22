# VIC-Chiffre: Schritt-für-Schritt-Anleitungen

## Anleitung 1: deine erste Nachricht verschlüsseln

1. Gib eine Nachricht in {{control:message-input}} ein, zum Beispiel
   `ATTACK AT DAWN. BY DAWN I MEAN 0500.`
2. Trage die Geheimnisse aus dem Wikipedia-Beispiel ein. **Merksatz**:
   *Twas the night before Christmas*. **Datum**: `13/9/1959`.
   **Persönliche Nr.**: `6`. **Schlüsselgruppe**: `72401`. (Für echte
   Nachrichten würdest du stattdessen auf **Neue Schlüsselgruppe
   würfeln** klicken.)
3. In {{control:output}} erscheinen Fünfergruppen. Das ist dein
   Geheimtext.
4. Schalte **Schlüsselberechnung zeigen** ein. Lies das Rechenblatt
   von oben: die Schlüsselgruppe (Zeile A), die Ziffern des Datums
   (Zeile B) und ihre Differenz (Zeile C). Fahre mit der Maus über
   eine Zeile, um zu sehen, wie sie entstand.
5. Scrolle zum Schachbrett. `A` steht auf `5` und `T` auf `9`. Die
   leeren Felder stehen auf `6` und `8`. Jeder Buchstabe aus den
   unteren Zeilen beginnt also mit `6` oder `8`.
6. Suche deine Schlüsselgruppe in der Ausgabe. Zähle fünf Gruppen vom
   Ende: Die sechste Ziffer des Datums, `5`, bestimmt die Stelle.

## Anleitung 2: mit den Geheimnissen entschlüsseln

1. Klicke auf {{control:swap}}, um zum Entschlüsseln zu wechseln. Füge
   die Fünfergruppen ein.
2. Gib Merksatz, Datum und persönliche Nummer ein. Die Schlüsselgruppe
   lässt du in Ruhe: Das Werkzeug liest sie aus der Nachricht und
   füllt das Feld für dich.
3. Der Klartext erscheint. Endet er mit ein paar `X`, streiche sie.
   Sie waren Füllung, damit sich die Zahl der Ziffern durch fünf
   teilen lässt.
4. Ändere jetzt eine Ziffer des Datums und sieh noch einmal hin. Der
   Text wird zu Unsinn. Jede Stufe hängt von jedem Geheimnis ab. Eine
   solche Chiffre nennt man {{term:product-cipher}}.

## Anleitung 3: Häyhänens eigenes Brett ausprobieren

1. Öffne **Alphabet** und wähle das kyrillische Brett.
2. Sieh dir die obere Zeile des Schachbretts an: `СНЕГОПА`. Das sind
   die ersten sieben Buchstaben von *снегопад*, russisch für
   „Schneefall“. Genau dieses Wort benutzte Häyhänen.
3. Das lateinische Brett hat zwei leere Felder, das kyrillische drei.
   Es hat also drei untere Zeilen. Das reicht für ein längeres
   Alphabet und ein paar Sonderzeichen.
4. Tippe eine kurze Nachricht auf Russisch und verschlüssele sie.
   Entschlüssele sie dann, um zu prüfen, dass sie unverändert
   zurückkommt. Das Brett nutzt das russische Alphabet. Ukrainische
   Buchstaben wie І oder Ї fallen deshalb weg.

## Anleitung 4: die Nachricht halbieren

1. Schalte **Nachricht halbieren** ein und setze **Schnitt bei** auf
   `20`.
2. Verschlüssele dieselbe Nachricht wie in Anleitung 1. Der
   Geheimtext ändert sich komplett. Das Werkzeug hat vor dem
   Verschlüsseln die beiden Hälften des Textes vertauscht.
3. Auch dein Empfänger braucht diese Zahl. Vereinbart sie vorher, wie
   die anderen Geheimnisse.
4. Entschlüssele mit ausgeschaltetem Halbieren. Die Nachricht kommt
   mit vertauschten Hälften heraus. Schalte die Option mit demselben
   Schnitt wieder ein, und der Text liest sich wieder normal.
