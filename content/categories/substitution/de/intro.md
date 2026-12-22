## Was die Familie verbindet

Eine Substitutionschiffre ersetzt jeden Buchstaben oder jedes Buchstabenpaar durch etwas anderes: einen anderen Buchstaben, eine Zahl, ein Symbol. Die Buchstaben behalten ihren Platz in der Nachricht, nur ihre Identität ändert sich. Der Schlüssel ist die Ersetzungstabelle. In der ganzen Familie geht es darum, wie diese Tabelle gebaut wird und wie oft sie wechselt.

## So funktionieren Substitutionschiffren

Mit einer [Caesar](/encoder/caesar/learn)-Verschiebung um 3 wird aus HELLO das Wort KHOOR: Jeder Buchstabe rückt drei Stellen im Alphabet weiter. Andere Wege zu einer festen Tabelle sind ein gemischtes Alphabet mit [Schlüsselwort](/encoder/keyword/learn) und das Gitter der [Freimaurer-Chiffre](/encoder/pigpen/learn). Dazu kommen das umgekehrte Alphabet von [Atbasch](/encoder/atbash/learn) und die Arithmetik der [Affinen Chiffre](/encoder/affine/learn). [Vigenère](/encoder/vigenere/learn), [Beaufort](/encoder/beaufort/learn), [Autokey](/encoder/autokey/learn), [Albertis Scheibe](/encoder/alberti/learn) und die [Enigma-Maschine](/encoder/enigma/learn) wechseln im Lauf der Nachricht zwischen vielen Tabellen. [Playfair](/encoder/playfair/learn) ersetzt Paare, und das [Polybios-Quadrat](/encoder/polybius/learn) macht Buchstaben zu Zahlen.

## So knackt man sie

Eine feste Tabelle verrät die Buchstabenhäufigkeiten der Sprache. E, T und A scheinen durch, und die {{term:frequency-analysis}} liest sie ab. Mehrere Tabellen verteilen diese Häufigkeiten. Der Kasiski-Test und der {{term:index-of-coincidence}} trennen sie wieder. Der [Knacker für die Vigenère-Verschlüsselung](/encoder/vigenere/cryptanalysis) führt Schritt für Schritt hindurch. Paarsubstitution verbirgt einzelne Buchstaben, verrät aber weiter die Häufigkeiten der Paare. So [fällt auch Playfair](/encoder/playfair/cryptanalysis).

## Geschichte

Sueton berichtet, dass Gaius Iulius Caesar seine privaten Briefe um drei Stellen verschob. Im 9. Jahrhundert beschrieb Al-Kindi in Bagdad die Häufigkeitsanalyse. Der Wettlauf zwischen besseren Tabellen und besserer Statistik lief weiter bis zur Enigma-Maschine und nach Bletchley Park.
