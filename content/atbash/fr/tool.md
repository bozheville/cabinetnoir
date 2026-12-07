# Le chiffre Atbash en bref

Atbash renverse l'{{term:alphabet}} comme un miroir : A s'échange avec
Z, B avec Y, C avec X, et ainsi de suite jusqu'au milieu. C'est à
l'origine un chiffre de scribes hébreux — son nom même est formé des
première, dernière, deuxième et avant-dernière lettres de l'alphabet
hébreu — et on le trouve dans le Livre de Jérémie. Il n'y a pas de
clé : c'est une {{term:substitution}} fixe, et l'appliquer deux fois
redonne le texte d'origine. C'est pourquoi cette page sert à la fois
d'encodeur et de décodeur du chiffre Atbash.

## Utiliser l'outil

- Tapez ou collez votre texte dans {{control:message-input}} ; le
  texte renversé s'affiche dans {{control:output}}.
- Choisissez l'alphabet à renverser avec {{control:alphabet-selector}} :
  latin par défaut, ou allemand, français, russe ou ukrainien.
- Cochez {{control:keep-spaces}} ou {{control:keep-case}} pour
  préserver les espaces entre les mots et les majuscules. Les
  chiffres, la ponctuation et les lettres absentes de l'alphabet
  choisi sont supprimés.
- Chiffrer et déchiffrer sont la même opération ; {{control:swap}} ne
  change que l'intitulé. Pour décoder, gardez l'alphabet de
  l'expéditeur.

## Un exemple rapide

`REVERSEME` devient `IVEVIHVNV`. R, 18ᵉ lettre, tombe sur I, 9ᵉ en
partant de la fin ; E tombe sur V. Repassez `IVEVIHVNV` dans l'outil
et `REVERSEME` revient.

## La table miroir d'Atbash

La table est tout le chiffre. Trouvez votre lettre dans la première
ligne ; sa lettre chiffrée se trouve dessous.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Questions fréquentes

### Encoder et décoder Atbash, est-ce la même opération ?

Oui. Le miroir est sa propre inverse : appliquez-le deux fois à un
message et le texte d'origine revient. Une seule opération fait les
deux.

### L'Atbash utilise-t-il une clé ?

Non. Un alphabet ne peut être retourné que d'une seule façon : la
correspondance est fixe et publique. Le seul réglage est l'alphabet
que l'outil renverse.

### Que signifie « Atbash » ?

Le nom reprend la méthode avec les lettres hébraïques : aleph, tav,
bet, shin. Aleph et tav sont la première et la dernière lettre de
l'alphabet, bet et shin la deuxième et l'avant-dernière.

### Comment décoder un message en Atbash ?

Comme on le chiffre. Collez le texte chiffré dans l'outil, le miroir
rend le texte clair. Gardez l'alphabet de l'expéditeur, sinon les
lettres tombent au mauvais endroit.

## Pour aller plus loin

Sans aucune clé, « casser » Atbash revient à le reconnaître : un seul
essai du miroir suffit, le sens apparaît ou c'est autre chose.

- [Le fonctionnement du chiffre Atbash](/encoder/atbash/learn), avec la
  table miroir complète
- [L'histoire d'Atbash](/encoder/atbash/history), du Livre de Jérémie
  aux livres d'énigmes
- [Exercices pratiques sur Atbash](/encoder/atbash/practice)
