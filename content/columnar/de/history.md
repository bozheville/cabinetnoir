# Geschichte der Spaltentransposition

## Älter als ihr Name

Buchstaben nach einem vereinbarten Muster umzustellen, ist eine der
ältesten Ideen der Kryptographie. Die spartanische Skytale ist ein Band,
das zeilenweise beschrieben und spaltenweise gelesen wird. Das ist eine
Transposition, nur ohne den Fachbegriff. Die Spaltenform mit einem
Schlüsselwort taucht in der Literatur des 17. Jahrhunderts auf. Im 19.
Jahrhundert stand sie in jedem wichtigen Chiffrierhandbuch. Sie brauchte
kein Gerät, keine Tabellen und keine Rechnung: nur ein Blatt Papier und
ein Wort, das man sich merken kann.

## Der Erste Weltkrieg: das Arbeitspferd an der Front

Der Stellungskrieg erzeugte Berge von Nachrichten. Erschöpfte Funker
und Melder mussten sie schnell verschlüsseln. Substitutionen ließen
sich durch Häufigkeitszählung angreifen, und Chiffriermaschinen gab es
an der Front noch nicht. Die Spaltentransposition, meist **zweimal**
mit zwei Schlüsselwörtern angewandt, wurde zur Standardchiffre mehrerer
Armeen, auch der deutschen. Die Franzosen lasen den deutschen
Funkverkehr mit. Sie lernten, die doppelte Transposition durch
Anagrammieren anzugreifen: Sie schoben vermutete Spaltenstücke
zusammen, bis Sätze erschienen. Ganze Abteilungen der militärischen
Kryptoanalyse waren damit im Grunde professionelle Puzzlewerkstätten.

## ADFGVX, 1918: die Transposition als zweites Schloss

Die raffinierteste deutsche Feldchiffre des Krieges, ADFGVX, verband
zwei Ideen. Zuerst kam die Fraktionierung: Jeder Klartextbuchstabe
wird zu zwei Koordinatenbuchstaben. Darauf folgte eine
Spaltentransposition mit Schlüsselwort. Die Transposition sollte genau
die Häufigkeiten zerstören, die die Koordinaten sonst zeigen würden.
Georges Painvin gelang der Durchbruch, indem er zuerst die
{{term:column-order}} rekonstruierte, gestützt auf die Menge des
Funkverkehrs. Erst dann griff er den Rest an. Die ADFGVX-Seiten dieser
App erzählen die Geschichte ausführlich. Die zweite Stufe ihres
Knackers ist derselbe Spaltenaufbau, den du hier übst.

## Die SOE und die Gedichtschlüssel

Im Zweiten Weltkrieg verschlüsselten Agenten der britischen Special
Operations Executive (SOE) hinter den feindlichen Linien ihre Berichte
mit doppelter Transposition. Sie funktionierte auf Papier, wo Maschinen
nicht einsetzbar waren. Leo Marks, der Kryptograph der SOE, gab den
Agenten Schlüssel, die sie nie vergessen würden. Er schrieb sie als
eigene Gedichte („The Life That I Have“), die man auswendig lernte,
statt sie mitzutragen. Ein Gedicht im Kopf, ein Gitter auf einem
Zettel: Die Spaltentransposition funktionierte gerade deshalb, weil ihr
Schlüssel im Gedächtnis liegt und nicht in einem Gerät, das man
erbeuten kann.

## Bis heute ein Lehrstück

Gegen einen Profi mit genug Funkverkehr schützte die
Spaltentransposition nie etwas, und das sollte sie auch nicht. Sie lebt
weiter als klarste Vorführung, dass *Reihenfolge verbergen* ein anderes
Problem ist als *Buchstaben verbergen*. Und sie ist das übliche erste
Kapitel jeder Lektion über Transpositionen: Das Gitter ist die Chiffre,
und der Schlüssel ist die Art, wie du es liest.

{{timeline:columnar}}
