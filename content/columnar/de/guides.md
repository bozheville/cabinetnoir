# Spaltentransposition: Schritt-für-Schritt-Anleitungen

## Anleitung 1: deine erste Transposition

1. Öffne das Werkzeug und tippe das Schlüsselwort `SUN` ein. Das
   Gitter zeigt die {{term:column-order}} als nummerierte Marken: Die 1
   steht unter der Spalte, die zuerst gelesen wird.
2. Tippe `MEET ME AT NOON` ein und vergleiche mit dem Gitter: Der
   Geheimtext besteht aus genau denselben Buchstaben, spaltenweise in
   der Reihenfolge der Marken gelesen.
3. Schalte auf Entschlüsseln und füge das Kryptogramm wieder ein. Die
   Nachricht kommt unverändert zurück. Kennst du die Lesereihenfolge,
   lässt sich die Transposition einfach umkehren.

## Anleitung 2: aufgefüllt oder unregelmäßig

1. Verschlüssele eine Nachricht, deren Länge nicht durch die Länge des
   Schlüsselworts teilbar ist. Nimm etwa 13 Buchstaben unter `SUN`
   (3 Spalten).
2. Verschlüssele einmal mit angekreuztem „Letzte Zeile unvollständig
   lassen“ und einmal ohne. Mit Auffüllen ist die Länge des Geheimtexts
   ein Vielfaches von 3, ohne Auffüllen ist sie 13. Schon die Form des
   Gitters verrät Information oder verbirgt sie.
3. Zähle, wie viele mögliche Spaltenzahlen die aufgefüllte Länge
   teilen. Jeder Teiler ist eine Hypothese, die ein Codeknacker prüfen
   muss. Unregelmäßige Gitter machen diese Liste kürzer.

## Anleitung 3: doppelte Transposition

1. Kreuze „Doppelte Transposition“ an und gib ein zweites
   Schlüsselwort ein, zum Beispiel `WOLF`.
2. Verschlüssele dieselbe Nachricht mit und ohne zweites Schlüsselwort
   und vergleiche die beiden Kryptogramme. Im doppelten bleiben keine
   lesbaren Spaltenstücke übrig. Genau diese Stücke verrät die einfache
   Chiffre.
3. Deshalb transponierten Armeen doppelt. Und deshalb beschränkt sich
   der geführte Knacker dieser App auf die einfache Variante.
