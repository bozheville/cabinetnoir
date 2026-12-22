## Was die Familie verbindet

Eine Transpositionschiffre behält jeden Buchstaben der Nachricht und ändert nur ihre Reihenfolge. Nichts wird ersetzt: Der Geheimtext ist ein Anagramm des Klartexts, mit genau denselben Buchstaben in genau derselben Anzahl. Der Schlüssel ist die Regel für das Umstellen.

## So funktionieren Transpositionschiffren

Die [Gartenzaun-Chiffre](/encoder/railFence/learn) (Rail Fence) schreibt die Nachricht im Zickzack über einige Zeilen und liest die Zeilen nacheinander aus. Mit zwei Schienen wird aus ATTACKATDAWN dann ATCADW TAKTAN. Die [Spaltentransposition](/encoder/columnar/learn) schreibt die Nachricht zeilenweise unter ein Schlüsselwort. Dann liest sie die Spalten in der alphabetischen Reihenfolge der Schlüsselbuchstaben. Die [Saknussemm-Chiffre](/encoder/saknussemm/learn) aus dem Roman von Jules Verne mischt ein Runengitter. [ADFGVX](/encoder/adfgvx/learn) nutzt eine Spaltentransposition als zweiten Schritt.

## So knackt man sie

Die Buchstaben bleiben unverändert, also passen ihre Häufigkeiten genau zur Sprache. Schon das verrät eine Transposition: E, T und A sind so häufig wie erwartet, nur an den falschen Stellen. Der Angriff heißt {{term:anagramming}}. Du probierst eine Breite oder eine Zahl von Schienen, legst die Spalten nebeneinander und schiebst sie. Ziel ist, dass häufige Paare wie TH und HE über die Spalten hinweg erscheinen. Ein Gartenzaun hat so wenige Schlüssel, dass du sie schnell alle durchprobierst. Der [Knacker für die Gartenzaun-Chiffre](/encoder/railFence/cryptanalysis) erledigt das. Schlüssel für die Spaltentransposition sind größer, doch Paarwerte lenken die Suche trotzdem. Das zeigt der [Knacker für die Spaltentransposition](/encoder/columnar/cryptanalysis).

## Geschichte

Die älteste bekannte Transposition ist die spartanische Skytale, ein Lederstreifen um einen Stab. Spaltentranspositionen füllten die Chiffrierhandbücher der Renaissance. 1864 eröffnete Jules Verne seine *Reise zum Mittelpunkt der Erde* mit einer verwürfelten Runenbotschaft.
