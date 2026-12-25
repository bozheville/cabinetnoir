# Le chiffre Atbash en bref

Atbash renverse l'{{term:alphabet}} comme un miroir : A s'échange avec
Z, B avec Y, C avec X, et ainsi de suite jusqu'au milieu. C'est à
l'origine un chiffre de scribes hébreux — son nom même est formé des
première, dernière, deuxième et avant-dernière lettres de l'alphabet
hébreu — et on le trouve dans le Livre de Jérémie et dans le Talmud.
Il n'y a pas de clé : c'est une {{term:substitution}} fixe, et
l'appliquer deux fois redonne le texte d'origine. C'est pourquoi cette
page sert à la fois d'encodeur et de décodeur du chiffre Atbash.

## Utiliser l'outil

- Tapez ou collez votre texte dans {{control:message-input}} ; le
  texte renversé s'affiche dans {{control:output}}.
- Choisissez l'alphabet à renverser avec {{control:alphabet-selector}} :
  latin par défaut, ou allemand, français, russe, ukrainien, hébreu ou
  grec. En hébreu, {{control:variant-selector}} propose aussi les
  chiffres frères Albam et Atbah.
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

## L'Atbash hébreu, de Jérémie à la tradition juive

Atbash est né avec l'alphabet hébreu. Ses 22 lettres se replient en 11
paires : א avec ת, ב avec ש, ג avec ר. Choisissez l'hébreu dans
{{control:alphabet-selector}} : l'outil renverse un texte hébreu
exactement comme un texte latin.

### Sheshach et Lev-kamai dans le Livre de Jérémie

Jérémie 25:26 et 51:41 nomment un royaume appelé Sheshach (ששך).
Renversez בבל, Babel, et vous obtenez ששך. Jérémie 51:1 parle des
habitants de Lev-kamai (לב קמי). Une fois renversé, le mot devient
כשדים, Kasdim : les Chaldéens.

Le Targum araméen lit Sheshach comme Babel, tout comme les
commentateurs Rachi (1040–1105) et Radak (vers 1160–1235). Le secret
était mince : le verset 51:41 nomme Babel en clair quelques mots plus
loin. Beaucoup de chercheurs y voient un jeu de mots de scribe plutôt
qu'un déguisement.

### Atbash et Albam dans le Talmud

Le Talmud de Babylone (Shabbat 104a) parcourt l'alphabet paire par
paire, א״ת ב״ש ג״ר ד״ק, et tire de chaque paire une leçon morale. La
même page passe ensuite à l'Albam (א״ל ב״ם), l'alphabet coupé en deux.

Sanhédrin 22a raconte l'histoire de l'inscription sur le mur de
Balthazar, dans le Livre de Daniel. Selon Rav, les sages du roi ne
pouvaient pas la lire parce qu'elle était écrite en Atbash. Renversez
מנא מנא תקל ופרסין et vous obtenez `יטת יטת אדך פוגחמט`, les lettres
exactes que cite le Talmud.

### Albam, Atbah et la Kabbale

Atbash a deux chiffres frères. L'outil propose les deux quand vous
choisissez l'hébreu :

- **Albam** (אלב״ם) coupe l'alphabet en deux : א va avec ל, ב avec מ.
- **Atbah** (את״ח) associe les lettres dont les valeurs numériques
  font 10 ou 100 : א (1) avec ט (9), י (10) avec צ (90). Dans la forme
  à 22 lettres utilisée ici, ק va avec ת et ר avec ש. ה et נ, restées
  sans partenaire, s'échangent entre elles.

Les kabbalistes rangent ces échanges parmi les méthodes de la temurah,
« l'échange ». Elles côtoient la gematria, où chaque lettre est aussi
un nombre.

### La théorie de Baphomet

En 1984, Hugh Schonfield, spécialiste des manuscrits de la mer Morte,
a proposé de lire « Baphomet » comme un code Atbash. Les Templiers
étaient accusés d'adorer une idole de ce nom. Écrit en hébreu, בפומת
se renverse en שופיא, que Schonfield lisait Sophia, « sagesse » en
grec. La plupart des historiens ne le suivent pas : le nom viendrait
plutôt d'une forme en ancien français du nom de Mahomet. Tapez בפומת
dans l'outil et jugez par vous-même.

### La table miroir hébraïque

Chaque colonne est une paire. Les deux lettres s'échangent entre elles.

|א|ב|ג|ד|ה|ו|ז|ח|ט|י|כ|
|---|---|---|---|---|---|---|---|---|---|---|
|ת|ש|ר|ק|צ|פ|ע|ס|נ|מ|ל|

Les lettres finales ך ם ן ף ץ comptent comme כ מ נ פ צ. L'outil les
ramène à leur forme simple et retire le niqqud avant le miroir : un
texte vocalisé passe donc aussi. Avec {{control:final-forms}} activé,
les lettres en fin de mot reprennent leur forme finale, comme dans le
ששך de Jérémie.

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

### L'Atbash se trouve-t-il dans la Bible ?

Oui. Les commentateurs le repèrent dans trois versets de Jérémie :
25:26 et 51:41, où Sheshach désigne Babel, et 51:1, où Lev-kamai
désigne Kasdim, les Chaldéens.

### Peut-on utiliser Atbash avec l'alphabet hébreu ou grec ?

Oui. Choisissez l'hébreu ou le grec dans le sélecteur d'alphabet.
L'hébreu compte 22 lettres, donc א s'échange avec ת ; le grec en
compte 24, donc Α s'échange avec Ω.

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
