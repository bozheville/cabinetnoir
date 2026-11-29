# Le chiffre bifide en bref

Le chiffre bifide est un chiffre manuel français, publié pour la
première fois par Félix Delastelle en 1895. Il écrit chaque lettre
sous la forme de sa ligne et de sa colonne dans un
{{term:polybius-square}}, puis mélange ces nombres à l'intérieur de
courts blocs. Chaque lettre du texte chiffré est faite de deux moitiés
de lettres du texte clair. Ce procédé s'appelle le
{{term:fractionation}}, et il efface les fréquences habituelles des
lettres.

## Comment utiliser l'outil

- Tapez ou collez votre texte dans {{control:message-input}}. Le texte
  chiffré apparaît dans {{control:output}}.
- Le sélecteur **Chiffre** choisit le bifide, avec son carré 5×5, ou
  le {{term:trifid}}, avec un cube 3×3×3.
- Le **Mot-clé** est facultatif. Ses lettres remplissent les premières
  cases, puis le reste de l'alphabet suit. Laissez-le vide pour le
  carré ordinaire.
- La **Période** fixe la longueur de chaque {{term:block}}, de 2 à 15
  lettres. **Message entier** fait de tout le texte un seul bloc. La
  valeur par défaut est 5.
- Le carré ou le cube sous les réglages montre la grille utilisée. Dans
  le bifide, I et J partagent une case : un J revient donc en I.
- Quand le premier bloc compte 15 lettres ou moins, un tableau en
  montre le détail : la ligne et la colonne de chaque lettre, les
  nombres lus en ligne et les nouvelles lettres.
- Seules les lettres sont chiffrées. Les espaces, les chiffres et la
  ponctuation disparaissent. Le trifide garde aussi le symbole `+`, sa
  27ᵉ case.
- Appuyez sur {{control:swap}} pour déchiffrer avec le même mot-clé et
  la même période.

## Un exemple rapide

Prenons `FLEE AT ONCE`, le mot-clé `DELASTELLE` et la période 5. Le
carré commence par `DELAS TBCFG`, donc F se trouve ligne 2, colonne 4.
Le texte chiffré est `TDAIFFIDSI`.

Avec **Message entier** au lieu de la période 5, le même texte donne
`TDEQTQBOSI`. La période fait partie de la clé.

## Pour aller plus loin

- [Fonctionnement du chiffre bifide](/encoder/bifid/learn), avec un
  exemple détaillé, bloc par bloc
- [Chiffre bifide : guides pas à pas](/encoder/bifid/learn#guides) pour
  un premier message et pour le cube trifide
- [Casser un chiffre bifide sans la clé](/encoder/bifid/cryptanalysis) :
  trouver la période, puis le carré
- [Histoire du chiffre bifide](/encoder/bifid/history) : le
  magasinier de Saint-Malo et son livre
- [Défis de chiffre bifide](/encoder/bifid/practice) à résoudre
  vous-même
