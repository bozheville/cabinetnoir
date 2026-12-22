# Geschichte der Affinen Chiffre

## Eine Verschiebung, gerade gezogen

Die Affine Chiffre hat keinen einzelnen Erfinder und keinen
dramatischen Auftritt. Sie ist die Verallgemeinerung der
Caesar-Verschiebung, die die Mathematik gratis mitliefert. Caesar
schiebt das Alphabet (`x + b`), die affine Regel multipliziert vor dem
Schieben (`a·x + b`). Der Name kommt von der affinen Funktion aus der
Schulalgebra, `f(x) = a·x + b`.

## Die Mathematik kommt spät

Chiffren dieser Form waren im Zeitalter der Handschriften sicher in
Gebrauch. Das systematische Verständnis kam aber erst mit der
Zahlentheorie. Man rechnet modulo 26 und fragt, welche Multiplikatoren
sich rückgängig machen lassen, also ein modulares Inverses haben.
Euler und Gauß hätten diese Frage elementar gefunden. Die Chiffre
wurde zur Lehrbuchübung: das kleinste System, in dem Verschlüsseln
Rechnen ist und der Schlüssel eine Formel.

## Das Familienporträt

Setz `a` = 1, und die Affine Chiffre ist Caesar. Setz `a` = 1, `b` =
13, und sie ist die Verschiebung von ROT13. Setz `a` = 7, `b` = 0, und
du hast die multiplikative Chiffre, die schon arabische Kryptographen
verzeichnet hatten. Die Affine Chiffre ist der Stammbaum als eine
einzige Formel. Deshalb lieben Lehrer sie, und Kryptoanalytiker
zucken nur mit den Schultern.

## Das Erbe: Rechnen als Schlüssel

Das eigentliche Erbe ist eine Idee. Bei der Affinen Chiffre ist der
Schlüssel ein Stück Mathematik statt einer Tabelle oder Scheibe. Und
der Satz „Der Schlüssel muss umkehrbar sein“ wird beweisbar
(Teilerfremdheit). Die Public-Key-Kryptographie folgt demselben
Gespür: der Durchbruch von Diffie und Hellman 1976, RSA ein Jahr
später. Statt Multiplikation nutzt sie Potenzieren, statt 26 Moduln
mit 2048 Bit.

{{timeline:affine}}
