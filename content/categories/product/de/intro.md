## Was die Familie verbindet

Eine Produktchiffre wendet zwei verschiedene Operationen nacheinander an, meist erst eine Substitution und dann eine Transposition. Jeder Schritt deckt die Schwäche des anderen ab. Die Substitution verbirgt, welche Buchstaben da sind, die Transposition verbirgt, wo sie stehen. Wer nur eine Schicht knackt, bekommt nichts Lesbares.

## So funktionieren Produktchiffren

Nimm HELLO in einem einfachen Polybios-Quadrat: 23 15 31 31 34. Schreibe diese zehn Ziffern nun zeilenweise unter einen Schlüssel aus zwei Buchstaben. Lies die Spalten dann in fester Reihenfolge aus. Die beiden Ziffern jedes Buchstabens landen an verschiedenen Stellen. Das ist die Idee hinter [ADFGVX](/encoder/adfgvx/learn). Diese Chiffre beschriftet ihr Quadrat mit den Buchstaben A, D, F, G, V und X und mischt das Ergebnis dann mit einer Spaltentransposition.

Die [Bifid-Chiffre](/encoder/bifid/learn) braucht dafür keinen zweiten Schlüssel. Sie schreibt in einem Block erst die Zeilen und dann die Spalten. Danach liest sie die Zahlen wieder paarweise. Die [Nihilisten-Chiffre](/encoder/nihilist/learn) addiert stattdessen einen wiederholten Zahlenschlüssel zu den Koordinaten. Die [VIC-Chiffre](/encoder/vic/learn) macht Buchstaben über ein Spreizschachbrett zu Ziffern. Das ist ein {{term:straddling-checkerboard}}. Danach schickt sie die Ziffern durch zwei Transpositionen.

## So knackt man sie

Jeden Buchstaben in zwei Teile zu spalten nennt man {{term:fractionation}}. Dann wirkt die Häufigkeitsanalyse nicht mehr direkt auf den Geheimtext. Angriffe lösen deshalb zuerst die zweite Schicht. Bei ADFGVX heißt das: die Spaltenreihenfolge aus vielen Nachrichten mit demselben Schlüssel finden. Danach liest man das Quadrat als einfache Substitution. Der [Knacker für die ADFGVX-Chiffre](/encoder/adfgvx/cryptanalysis) geht diesen Weg. Der [Knacker für die Nihilisten-Chiffre](/encoder/nihilist/cryptanalysis) findet die Schlüssellänge aus den Zahlen, ganz ähnlich wie bei Vigenère.

Der [Knacker für die Bifid-Chiffre](/encoder/bifid/cryptanalysis) nutzt die Blöcke. Buchstaben, die etwa einen halben Block auseinanderliegen, bilden Paare wie englische Buchstaben. Das verrät die Periode. Die VIC-Chiffre wurde nie durch Kryptoanalyse geknackt. Das FBI las sie 1957, nachdem der Spion, für den sie bestimmt war, übergelaufen war.

## Warum diese Chiffren in mehreren Familien stehen

Nihilisten-Chiffre, Bifid und ADFGVX gehen von einem Polybios-Quadrat aus und stehen deshalb auch dort. ADFGVX ist außerdem eine Transposition.

## Geschichte

Die Nihilisten-Chiffre trug in den 1880er Jahren Gefängnisbriefe in Russland. Félix Delastelle, ein Lagerverwalter in Saint-Malo, veröffentlichte die Bifid-Chiffre 1895. Fritz Nebel entwarf ADFGVX, und im März 1918 nahm das deutsche Heer sie in Dienst. Georges Painvin vom französischen Chiffrierbüro knackte noch im selben Frühjahr den Schlüssel eines Tages.

Die VIC-Chiffre schloss die Epoche ab. Reino Häyhänen, ein sowjetischer Spion in New York, nutzte sie in den 1950er Jahren. Niemand las seine Nachrichten, bis er 1957 überlief.
