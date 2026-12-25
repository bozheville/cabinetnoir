# Le chiffre Atbash en bref

Atbash renverse l'{{term:alphabet}} comme un miroir : A s'échange avec
Z, B avec Y, C avec X, et ainsi de suite jusqu'au milieu. Le nom est
hébreu : il est formé des première, dernière, deuxième et
avant-dernière lettres de l'alphabet hébreu. Le Talmud énumère ses
paires de lettres, et les commentateurs juifs le lisent dans le Livre
de Jérémie.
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

Atbash porte un nom hébreu, et ses plus anciens exemples connus sont
hébreux. Les 22 lettres se replient en 11 paires : א avec ת, ב avec ש,
ג avec ר. Choisissez l'hébreu dans {{control:alphabet-selector}} :
l'outil renverse un texte hébreu exactement comme un texte latin.

### Sheshach et Lev-kamai dans le Livre de Jérémie

Jérémie 25:26 et 51:41 nomment un royaume appelé Sheshach (ששך).
Aucune autre source ancienne ne mentionne un tel lieu. Renversez בבל,
Babel, et vous obtenez ששך. Jérémie 51:1 parle des habitants de
Lev-kamai (לב קמי). Une fois renversé, le mot devient כשדים, Kasdim :
les Chaldéens.

La lecture Atbash vient du commentaire juif. Le Targum araméen traduit
simplement les noms par Babel et les Chaldéens. Les commentateurs
médiévaux Rachi (1040–1105) et Radak (vers 1160–1235) les expliquent
par Atbash.{{flag:tradition}}

Beaucoup de chercheurs modernes et de traductions de la Bible
acceptent cette lecture pour Sheshach, car le verset 51:41 le met en
parallèle avec Babel. La traduction anglaise NIV précise ainsi en note
que Sheshak est un cryptogramme pour Babylone. Les versets ne disent
pourtant jamais employer un chiffre, et personne ne sait pourquoi
l'auteur s'en serait servi.

### Atbash et Albam dans le Talmud

Le Talmud de Babylone (Shabbat 104a) parcourt l'alphabet paire par
paire, א״ת ב״ש ג״ר ד״ק, et tire de chaque paire une leçon morale. La
même page passe ensuite à l'Albam (א״ל ב״ם), l'alphabet coupé en deux.
Ici, les paires Atbash sont écrites dans le texte lui-même.

Sanhédrin 22a demande pourquoi les sages de Balthazar, dans le Livre
de Daniel, ne pouvaient pas lire l'inscription du mur. Rav répond
qu'elle était écrite « en gematria », sous la forme `יטת יטת אדך פוגחמט`.
Rachi explique ces lettres comme l'Atbash de מנא מנא תקל ופרסין, et
l'outil donne le même résultat. Shmuel, Rabbi Yohanan et Rav Ashi
proposent d'autres jeux de lettres sur la même page : le Talmud
consigne un débat, pas une réponse unique.

### Albam, Atbah et la Kabbale

Atbash a deux chiffres frères. L'outil propose les deux quand vous
choisissez l'hébreu :

- **Albam** (אלב״ם) coupe l'alphabet en deux : א va avec ל, ב avec מ.
- **Atbah** (את״ח) associe les lettres dont les valeurs numériques
  font 10 ou 100 : א (1) avec ט (9), י (10) avec צ (90). Dans la forme
  à 22 lettres utilisée ici, ק va avec ת et ר avec ש. ה et נ, restées
  sans partenaire, s'échangent entre elles.

Dans la Kabbale, ces échanges relèvent de la temurah, « l'échange » :
une façon de lire un texte en permutant ses lettres. Elle côtoie la
gematria, où chaque lettre est aussi un nombre. Ce sont deux méthodes
d'interprétation. Elles montrent ce qu'un lecteur peut trouver dans un
texte, pas ce que son auteur voulait dire.{{flag:tradition}}

### L'hypothèse de Baphomet

En 1984, Hugh Schonfield, spécialiste des manuscrits de la mer Morte,
a proposé de lire « Baphomet » comme un code Atbash. Les Templiers
étaient accusés d'adorer une idole de ce nom. Écrit en hébreu, בפומת
se renverse en שופיא, que Schonfield lisait Sophia, « sagesse » en
grec.{{flag:tradition}} Aucun document ne l'appuie, et les historiens
rejettent cette idée : le nom vient très probablement d'une forme en
ancien français du nom de Mahomet. L'outil montre l'échange de
lettres, mais un échange de lettres ne prouve à lui seul aucun sens
caché.

{{note:tradition}}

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

La Bible ne nomme jamais l'Atbash. Des commentateurs juifs comme Rachi
et Radak lisent deux noms de Jérémie comme de l'Atbash : Sheshach
(25:26, 51:41) pour Babel, et Lev-kamai (51:1) pour Kasdim, les
Chaldéens. Beaucoup de chercheurs modernes l'acceptent pour Sheshach.
Cela reste une interprétation du texte, non une affirmation du texte
lui-même, et non une question de doctrine religieuse.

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
