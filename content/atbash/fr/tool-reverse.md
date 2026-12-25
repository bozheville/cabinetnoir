# Déchiffrer le chiffre Atbash

Pour déchiffrer Atbash, aucune clé n'est nécessaire : il suffit de
connaître l'alphabet que l'expéditeur a renversé. Le déchiffrement
renverse le texte une seconde fois : Z redevient A, Y redevient B. Le
seul réglage qui peut tromper, c'est l'alphabet. Avec le mauvais, les
lettres tombent au mauvais endroit.

## Utiliser l'outil de déchiffrement

- Collez le texte chiffré dans {{control:message-input}} ; le texte
  clair s'affiche dans {{control:output}}.
- Choisissez l'alphabet de l'expéditeur dans
  {{control:alphabet-selector}}. L'alphabet français est ici un simple
  A–Z : il déchiffre exactement comme le latin. L'hébreu et le grec
  sont aussi proposés ; en hébreu, {{control:variant-selector}} passe
  à l'Albam ou à l'Atbah.
- Côté déchiffrement, il n'y a pas de cases pour les espaces et la
  casse. Les espaces et les majuscules restent toujours ; les chiffres,
  la ponctuation et les lettres hors de l'alphabet sont supprimés.
- {{control:swap}} passe au chiffrement, qui est le même miroir. Seul
  l'intitulé change.

## Un exemple rapide

`IVEVIHVNV` donne `REVERSEME`. I, 9ᵉ lettre, tombe sur R, 9ᵉ en
partant de la fin ; V tombe sur E. Écrit avec espaces et majuscules,
`Ivevihv nv!` donne `Reverse me`, sans le point d'exclamation.

Le mauvais alphabet montre l'importance du réglage. Avec l'alphabet
allemand, qui compte 30 lettres, `IVEVIHVNV` donne `QCUCQRCMC`. Avec
l'alphabet russe, ukrainien, hébreu ou grec, le résultat est vide :
aucune lettre latine ne passe. L'inverse est vrai aussi : un texte
chiffré en hébreu ne donne rien avec l'alphabet latin.

## Déchiffrer l'Atbash hébreu

Choisissez l'hébreu dans {{control:alphabet-selector}} et collez ששך.
L'outil rend בבל, Babel. C'est ainsi que Rachi explique Sheshach en
Jérémie 25:26, et le Targum araméen traduit le nom par Babel. Les
lettres finales et le niqqud sont
ramenés à la forme simple avant le miroir : ך se lit donc comme כ et
tombe sur ל. {{control:final-forms}} décide si les lettres en fin de
mot du texte clair s'affichent en ך ם ן ף ץ.

Essayez לב קמי, tiré de Jérémie 51:1 : le texte déchiffré est כש דים,
Kasdim, les Chaldéens. L'histoire de ces versets, le Talmud et les
chiffres frères Albam et Atbah sont racontés sur la
[page de l'encodeur Atbash](/encoder/atbash/direct).

## La table miroir d'Atbash

Le miroir est tout le chiffre. Trouvez la lettre chiffrée dans la
seconde ligne ; sa lettre claire se trouve au-dessus.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Pas sûr que ce soit de l'Atbash ?

- [Le fonctionnement du chiffre Atbash et pourquoi il tombe aussitôt](/encoder/atbash/learn),
  avec la table miroir complète
- [Identifier un chiffre inconnu](/identify) si le miroir ne donne
  rien ; l'outil teste Atbash, les décalages de César et d'autres
  chiffres
- [L'histoire d'Atbash](/encoder/atbash/history), du Livre de Jérémie
  aux livres d'énigmes
- [Exercices de déchiffrement sur Atbash](/encoder/atbash/practice)
