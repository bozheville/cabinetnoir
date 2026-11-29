# Casser le chiffre bifide

Le bifide a un point faible, et il se trouve dans chaque bloc. Deux
lettres chiffrées distantes d'environ un demi-bloc sont faites de la
même paire de lettres du texte clair. Ces paires suivent donc les
paires de lettres de l'anglais, simplement déguisées. Elles trahissent
la période, et le carré vient ensuite par essais successifs.
L'assistant de l'onglet Cryptanalyse suit cette attaque en trois
étapes.

{{challenge:bifid-demo}}

## Le point faible : les paires à un demi-bloc

Prenons un bloc de 10 lettres. La lettre chiffrée 1 est faite des
lignes des lettres claires 1 et 2. La lettre chiffrée 6 est faite de
leurs colonnes. La paire (1, 6) représente donc la paire claire (1, 2),
et il en va de même pour (2, 7), (3, 8) et ainsi de suite.

Les paires fréquentes de l'anglais, comme TH ou HE, deviennent ainsi
des paires fréquentes du chiffré à cette distance. À une mauvaise
distance, les paires semblent aléatoires. Avec une période impaire,
les moitiés sont décalées d'une lettre : le signal est plus faible et
demande plus de texte.

## L'assistant, étape par étape

1. **Période.** L'assistant rassemble les paires de lettres que chaque
   longueur de bloc relierait, et mesure à quel point elles sont
   inégales. Chaque carte correspond à une période. En mode Facile, les
   cartes sont classées, la meilleure en tête, avec une barre pour
   chaque score. En Moyen et Difficile, elles restent dans l'ordre
   simple, sans barre. Choisissez-en une, et si la recherche du carré
   n'aboutit pas, revenez en essayer une autre.
2. **Carré.** Il ne manque plus que les 25 cases. Tapez un mot-clé si
   vous en devinez un, ou partez d'un carré aléatoire. Appuyez ensuite
   sur **Chercher un meilleur carré**. La recherche fait des échanges
   au hasard pendant environ un quart de seconde, et garde ceux qui
   rendent l'aperçu plus proche de l'anglais. **Améliorer d'un pas**
   essaie les 300 échanges de deux cases et garde le meilleur. Vous
   pouvez aussi cliquer sur deux cases pour les échanger à la main.
3. **Terminé.** Quand l'aperçu se lit comme de l'anglais, le carré
   retrouvé passe dans l'onglet Outil avec **Utiliser ce résultat**. Si
   le carré commence par un mot-clé, l'assistant l'indique.

**Passer l'analyse** quitte l'assistant à n'importe quelle étape. Rien
ne change tant que vous n'utilisez pas le résultat.

## Combien de texte il faut

La recherche a besoin d'environ 200 lettres pour trouver le bon carré.
Sur un texte plus court, elle s'arrête souvent sur un carré presque
lisible, sans l'être tout à fait. L'assistant prévient sous 200
lettres. Les énigmes de l'American Cryptogram Association font 125 à
150 lettres et sont faites pour être difficiles.

Si l'aperçu est à moitié lisible, relancez la recherche. Chaque
recherche part du carré actuel, les bonnes pistes sont donc gardées.

## Les blocs d'un seul tenant

Avec **Message entier** comme période, le texte forme un seul long
bloc. Le signal des paires existe encore, à la moitié de la longueur
du message, mais il ne couvre chaque paire claire qu'une fois. En
pratique, la recherche ne trouve presque jamais le carré à partir de
cela seul. Les vrais utilisateurs du bifide choisissaient des périodes
courtes, et c'est pour elles que l'assistant est conçu.

## Pourquoi il n'y a pas de casseur de trifide

Le {{term:trifid}} coupe chaque lettre en trois nombres, et non en
deux. Une lettre chiffrée mélange des tiers de trois lettres claires :
aucune distance unique ne la relie à une seule paire de l'anglais. Le
cube a aussi 27 cases au lieu de 25, et le nombre de cubes possibles
est bien plus grand. C'est pourquoi l'assistant ne traite que le
bifide.

## En résumé

Le bifide cache bien les fréquences des lettres, mais ses blocs gardent
les paires de l'anglais à distance fixe. Trouvez cette distance, et le
carré cède à une recherche patiente.
