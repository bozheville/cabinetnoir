# Déchiffrer le chiffre bifide

Pour déchiffrer un message bifide, il faut deux choses : le carré et
la période. L'outil écrit chaque lettre chiffrée sous la forme de sa
ligne et de sa colonne, aligne ces nombres sur une seule ligne, puis
coupe cette ligne en deux. La première moitié donne les lignes, la
seconde les colonnes. Un mauvais carré ou une mauvaise période donne
une suite de lettres fausses.

## Utiliser l'outil de déchiffrement

- Collez le texte chiffré dans {{control:message-input}}. Le texte
  clair apparaît dans {{control:output}}.
- Réglez **Chiffre** sur bifide ou trifide, comme l'expéditeur.
- Tapez le **Mot-clé** de l'expéditeur, ou laissez-le vide pour le
  carré ordinaire.
- Choisissez la même **Période**. Chaque bloc est défait à part, la
  longueur des blocs doit donc être exactement la même.
- Le tableau de détail montre le premier bloc à l'envers : les lettres
  deviennent des nombres, et les nombres se lisent en colonne au lieu
  d'en ligne.
- Le J a été lu comme un I avant le chiffrement, il revient donc en I.
  Les espaces et la ponctuation ne reviennent pas.
- Pour chiffrer une réponse, repassez en chiffrement avec
  {{control:swap}}.

## Un exemple rapide

Collez `TDAIFFIDSI` avec le mot-clé `DELASTELLE` et la période 5.
L'outil donne `FLEEATONCE`. Le premier bloc, `TDAIF`, devient les
nombres `21 11 14 32 24`. Les cinq premiers chiffres, `21111`, sont les
lignes de F, L, E, E et A.

Une mauvaise période casse les blocs. Avec la période 4, le même texte
donne `TALECPTOLW`, où rien ne ressemble à de l'anglais. Un mauvais
mot-clé fait de même : `CASTLE` donne `AQBITDOKDB`.

## Pas de clé ?

- [Casser un chiffre bifide sans la clé](/encoder/bifid/cryptanalysis) :
  l'assistant trouve la période grâce aux paires de lettres, puis
  cherche le carré
- [Casser le chiffre bifide](/encoder/bifid/learn#breaking-it) :
  pourquoi la période trahit le chiffre
- [Fonctionnement du chiffre bifide](/encoder/bifid/learn), bloc par
  bloc
- [Défis de chiffre bifide](/encoder/bifid/practice) à déchiffrer
- [Identifier un chiffre inconnu](/identify) si vous n'êtes pas sûr
  que le texte soit du bifide
