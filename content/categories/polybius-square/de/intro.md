## Was die Familie verbindet

Eine Chiffre mit Polybios-Quadrat schreibt das Alphabet in ein Gitter und ersetzt jeden Buchstaben durch seine Zeile und Spalte. Buchstaben werden zu Koordinatenpaaren aus Ziffern oder Zeichen, und der Geheimtext sieht aus wie Zahlen. Das {{term:polybius-square}} selbst ist eine einfache Substitution. Zahlen laden aber zum Rechnen und Umstellen ein. Deshalb steht das Quadrat am Anfang mehrerer stärkerer Chiffren.

## So funktionieren Chiffren mit Polybios-Quadrat

Im einfachen 5×5-Quadrat teilen sich I und J ein Feld. H steht in Zeile 2, Spalte 3, und aus HELLO wird 23 15 31 31 34. Die [Polybios-Chiffre](/encoder/polybius/learn) hört hier auf oder mischt das Gitter mit einem Schlüsselwort. Die [Nihilisten-Chiffre](/encoder/nihilist/learn) addiert zu jedem Paar die Koordinaten eines wiederholten Schlüssels. Die [Bifid-Chiffre](/encoder/bifid/learn) schreibt in einem Block erst die Zeilen und dann die Spalten. Danach liest sie die Zahlen wieder paarweise. [ADFGVX](/encoder/adfgvx/learn) beschriftet Zeilen und Spalten mit den Buchstaben A, D, F, G, V und X und stellt die Koordinaten dann spaltenweise um.

## So knackt man sie

Ein bloßes Quadrat ist eine verkleidete monoalphabetische Substitution. Zähle die Paare, und die {{term:frequency-analysis}} liest sie als Buchstaben. Der [Knacker für die Polybios-Chiffre](/encoder/polybius/cryptanalysis) tut genau das. Der Schlüssel der Nihilisten-Chiffre fügt ein wiederholtes Muster hinzu. Wie bei Vigenère fällt es, sobald seine Länge bekannt ist. Mehr dazu zeigt der [Knacker für die Nihilisten-Chiffre](/encoder/nihilist/cryptanalysis). ADFGVX teilt jeden Buchstaben in zwei Hälften und brauchte einen ganz anderen Angriff. Dieses Teilen heißt {{term:fractionation}}. Auch Bifid fraktioniert, doch seine Blöcke halten Buchstabenpaare in festem Abstand. Der [Knacker für die Bifid-Chiffre](/encoder/bifid/cryptanalysis) sucht zuerst diesen Abstand.

## Warum manche Chiffren auch anderswo stehen

Nihilisten-Chiffre, Bifid und ADFGVX beginnen mit einem Quadrat und fügen dann einen zweiten Schritt hinzu. Damit sind sie auch Produktchiffren, und ADFGVX gehört außerdem zur Familie der Transposition.

## Geschichte

Polybios, der griechische Geschichtsschreiber des 2. Jahrhunderts v. Chr., beschrieb das Gitter als Signalverfahren. Später klopften Gefangene es an Wände. Russische Revolutionäre der 1880er Jahre addierten Zahlen dazu. Félix Delastelle teilte 1895 seine Koordinaten auf, und 1918 baute das deutsche Heer ADFGVX darauf.
