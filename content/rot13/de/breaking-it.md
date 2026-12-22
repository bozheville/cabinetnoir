# ROT13 knacken

ROT13 lässt sich im eigentlichen Sinn gar nicht „angreifen“: Die
Verschiebung steht schon im Namen. Diese Seite ist kurz, und genau
das ist die Lektion.

## Die Schwäche: Der Name ist der Schlüssel

Caesar hielt die Verschiebung geheim, ROT13 schreibt sie in den Titel.
Es gibt keinen Schlüsselraum, nur eine Möglichkeit mit bekannter
Verschiebung. Es gibt also nichts durchzuprobieren und nichts zu
erschließen. Eine {{term:brute-force}} ist hier ein einziger Versuch,
der immer gelingt.

## Der Angriff: einfach noch einmal

1. Füge den {{term:ciphertext}} in das Werkzeug ein. ROT13 ist
   selbstinvers: Derselbe Schritt, der den Text erzeugt hat, hebt ihn
   wieder auf.
2. Keine Häufigkeitsanalyse, kein {{term:crib}}, keine Statistik. Die Buchstabenverteilung eines
   ROT13-Texts ist genau die des Originals, nur umbenannt. Ein
   geübtes Auge liest umbenanntes Englisch fast direkt.

## Wozu es trotzdem taugt

ROT13 schützt vor *versehentlichem* Lesen. Etwa wenn jemand beim
Überfliegen die Pointe eines Witzes erwischt oder sich die Handlung
nicht verderben lassen will. Das ist ein echter Nutzen, nur kein
kryptographischer. Dieselbe Lehre zieht Atbasch eine Seite vorher:
Eine Chiffre ohne Schlüssel ist eine Bequemlichkeit.

## Die Familienähnlichkeit

ROT13 ist die Affine Chiffre mit `a` = 1, `b` = 13. Es ist auch die
einzige Caesar-Verschiebung, die ihre eigene Umkehrung ist. In der
Familie der monoalphabetischen Chiffren markiert ROT13 den Boden: gar
kein Schlüssel, gar keine Sicherheit. Gerade deshalb gehört es fest
zur Netiquette.
