# Fonctionnement du chiffre bifide

## L'idée en bref

Le bifide transforme chaque lettre en deux nombres, sa ligne et sa
colonne dans un {{term:polybius-square}}. Dans chaque {{term:block}},
il écrit d'abord toutes les lignes, puis toutes les colonnes, et relit
cette suite par paires. Chaque paire désigne une nouvelle lettre du
même carré.

## La recette

1. **Construire le carré.** On écrit le mot-clé dans une grille 5×5,
   sans les lettres répétées, puis le reste de l'alphabet. I et J
   partagent une case. Avec `DELASTELLE`, les lignes sont
   `DELAS TBCFG HIKMN OPQRU VWXYZ`.
2. **Couper le message en blocs.** La {{term:period}} est la longueur
   du bloc. `FLEEATONCE` en période 5 donne `FLEEA` et `TONCE`. Le
   dernier bloc peut être plus court.
3. **Écrire les coordonnées sous chaque lettre.** F se trouve ligne 2,
   colonne 4. Pour `FLEEA`, les lignes sont `2 1 1 1 1` et les colonnes
   `4 3 2 2 4`.
4. **Lire en ligne.** On met la ligne des lignes puis celle des
   colonnes bout à bout : `2111143224`. C'est l'étape de
   {{term:fractionation}}. Chaque lettre est désormais coupée en deux,
   et ses moitiés sont à des endroits différents.
5. **Regrouper par paires.** `21 11 14 32 24`. Chaque paire est de
   nouveau une ligne et une colonne, elle désigne donc une lettre :
   `T D A I F`.
6. **Recommencer pour chaque bloc.** `TONCE` devient `FIDSI`, et le
   texte chiffré est `TDAIFFIDSI`.

## Un exemple détaillé

{{example:bifid-basic}}

Chaque ligne correspond à une lettre du texte clair. La deuxième
colonne donne sa propre ligne et sa propre colonne. La troisième donne
la paire lue en ligne à la même position, et la dernière la lettre que
cette paire désigne. Dans le premier bloc, F donne `24`, mais la
première paire lue en ligne est `21` : les lignes de F et de L réunies.

## Comment se fait le déchiffrement

Le déchiffrement suit la recette à l'envers, un bloc à la fois. On
écrit chaque lettre chiffrée sous la forme de ses deux nombres, sur
une seule ligne. On coupe la ligne en deux : la première moitié
contient les lignes, la seconde les colonnes. On les lit en colonne,
par paires, et les lettres du texte clair reviennent.

{{try:bifid-basic}}

## Le trifide : la même idée dans un cube

Le {{term:trifid}} utilise un cube 3×3×3 de 27 symboles : les 26
lettres et `+`. Chaque lettre reçoit trois nombres, sa couche, sa ligne
et sa colonne, chacun de 1 à 3. Le bloc s'écrit sur trois lignes, se
lit en ligne et se regroupe par trois. Passez **Chiffre** sur trifide
dans l'outil pour voir le cube.

## Pourquoi la période compte

Une lettre modifiée ne change que son propre bloc. `FLEEATONCE` et
`FLEDATONCE` diffèrent par la quatrième lettre, et leurs chiffrés
`TDAIFFIDSI` et `TDAIAFIDSI` diffèrent à un seul endroit. À
l'intérieur d'un bloc, en revanche, des lettres distantes d'environ un
demi-bloc viennent de la même paire du texte clair. Ce lien est le
point faible qu'exploite le
[casseur de bifide](/encoder/bifid/cryptanalysis).
