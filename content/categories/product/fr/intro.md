## Ce qui unit la famille

Un chiffrement produit applique deux opérations différentes l'une après l'autre, en général une substitution puis une transposition. Chaque étape couvre la faiblesse de l'autre : la substitution cache quelles lettres sont présentes, la transposition cache où elles se trouvent. Casser une seule couche ne donne rien de lisible.

## Comment ça marche

Prenez HELLO dans un carré de Polybe simple : 23 15 31 31 34. Écrivez maintenant ces dix chiffres en lignes sous une clé de deux lettres et lisez les colonnes dans un ordre fixé : les deux chiffres de chaque lettre se retrouvent à des endroits différents. C'est l'idée d'[ADFGVX](/encoder/adfgvx/learn), qui étiquette son carré avec les lettres A, D, F, G, V et X puis mélange le résultat par une transposition par colonnes.

Le [chiffre bifide](/encoder/bifid/learn) n'a pas besoin d'une seconde clé pour cela. Il écrit d'abord les lignes d'un bloc, puis les colonnes, et relit les nombres par paires. Le [chiffre nihiliste](/encoder/nihilist/learn), lui, ajoute aux coordonnées une clé numérique répétée. Le [chiffre VIC](/encoder/vic/learn) change les lettres en chiffres avec un {{term:straddling-checkerboard}}, puis les fait passer par deux transpositions.

## Comment on le casse

Couper chaque lettre en deux morceaux empêche l'analyse fréquentielle de s'appliquer directement au chiffré ; ce procédé s'appelle {{term:fractionation}}. Les attaques défont donc d'abord la seconde couche. Pour ADFGVX, il s'agit de trouver l'ordre des colonnes à partir de nombreux messages chiffrés avec la même clé, puis de lire le carré comme une substitution simple ; le [casseur d'ADFGVX](/encoder/adfgvx/cryptanalysis) suit cette voie. Le [casseur nihiliste](/encoder/nihilist/cryptanalysis) trouve la longueur de la clé à partir des nombres, à la manière du chiffre de Vigenère.

Le [casseur de bifide](/encoder/bifid/cryptanalysis) s'appuie sur les blocs : des lettres distantes d'environ un demi-bloc forment des paires comme celles de l'anglais, ce qui trahit la période. Le VIC n'a jamais été cassé par la cryptanalyse. Le FBI l'a lu en 1957, après la défection de l'espion à qui il était destiné.

## Pourquoi ces chiffres apparaissent dans plusieurs familles

Le nihiliste, le bifide et ADFGVX partent d'un carré de Polybe, ils figurent donc aussi dans cette famille, et ADFGVX est également une transposition.

## Histoire

Le chiffre nihiliste servait aux lettres de prison dans la Russie des années 1880. Félix Delastelle, magasinier à Saint-Malo, publie le bifide en 1895. ADFGVX fut conçu par Fritz Nebel et entra en service dans l'armée allemande en mars 1918. Georges Painvin, du bureau du chiffre français, cassa la clé d'une journée dès ce printemps-là.

Le chiffre VIC clôt cette époque. Reino Häyhänen, espion soviétique à New York, l'utilisait dans les années 1950, et personne n'a lu ses messages avant sa défection en 1957.
