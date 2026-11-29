# Chiffre bifide : guides pas à pas

## Guide 1 : chiffrer votre premier message

1. Tapez `FLEE AT ONCE` dans {{control:message-input}}.
2. Tapez `DELASTELLE` dans **Mot-clé**. Le carré sous les réglages
   commence maintenant par `DELAS`, sans les lettres répétées.
3. Laissez **Période** sur 5. Le texte chiffré `TDAIFFIDSI` apparaît
   dans {{control:output}}.
4. Regardez le tableau de détail. Sous F, vous voyez la ligne `2` et la
   colonne `4`. La suite lue en ligne, `21 11 14 32 24`, donne
   `T D A I F`.
5. Appuyez sur {{control:swap}}. L'outil déchiffre, et `FLEEATONCE`
   revient.

## Guide 2 : voir l'effet de la période

1. Gardez le texte et le mot-clé du guide 1, en mode chiffrement.
2. Réglez **Période** sur **Message entier**. Le texte chiffré devient
   `TDEQTQBOSI`. Les deux premières lettres restent les mêmes, les
   autres changent.
3. Réglez **Période** sur 4. Le tableau de détail ne montre plus que
   les quatre premières lettres, `FLEE`.
4. Réglez **Période** sur 15. Le texte n'a que 10 lettres, le résultat
   est donc le même qu'avec **Message entier**.
5. Déchiffrez `TDAIFFIDSI` en période 4. Vous obtenez `TALECPTOLW`.
   Les deux correspondants doivent utiliser la même période.

## Guide 3 : changer une lettre

1. Chiffrez de nouveau `FLEEATONCE` avec `DELASTELLE` en période 5.
2. Changez la quatrième lettre : tapez `FLEDATONCE`. Le résultat
   devient `TDAIAFIDSI`. Seule la cinquième lettre a changé.
3. Changez plutôt la première lettre : `ALEEATONCE`. Observez les
   lettres qui bougent. Elles sont toutes dans le premier bloc.
4. Les lettres du second bloc, `FIDSI`, ne changent jamais. Chaque
   bloc est chiffré à part.

## Guide 4 : essayer le cube trifide

1. Passez **Chiffre** sur **Trifide (cube 3×3×3)**. Le carré devient
   trois petites couches de neuf cases.
2. Tapez `FELIX` dans **Mot-clé** et `FLEE AT ONCE` dans
   {{control:message-input}}. Laissez **Période** sur 5.
3. Le résultat est `FFFJNVFWBV`. Le tableau de détail a maintenant
   trois lignes : couche, ligne et colonne.
4. Le cube a 27 cases : J a donc sa propre case, et `+` est le 27ᵉ
   symbole. Tapez un `J` : il reste un `J` après le déchiffrement.
5. Appuyez sur {{control:swap}} pour vérifier : `FLEEATONCE` revient.
