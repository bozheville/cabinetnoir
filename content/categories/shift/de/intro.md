## Was die Familie verbindet

Eine Verschiebechiffre schiebt das ganze Alphabet um eine feste Zahl von Stellen weiter. Jeder Buchstabe rückt um denselben Betrag, und dieser Betrag heißt {{term:shift}}. Das Alphabet läuft im Kreis, auf Z folgt also wieder A. Die Verschiebung ist der ganze Schlüssel, und bei 26 Buchstaben gibt es nur 25 brauchbare.

## So funktionieren Verschiebechiffren

Die [Caesar-Verschlüsselung](/encoder/caesar/learn) mit einer Verschiebung um 3 macht aus HELLO das Wort KHOOR: H rückt zu K, E zu H, L zu O. Zum Dekodieren schiebst du drei Stellen zurück. [ROT13](/encoder/rot13/learn) ist der Sonderfall mit einer Verschiebung um 13, genau dem halben Alphabet. Wendest du es zweimal an, bist du wieder am Anfang. Dieselbe Operation verbirgt einen Text also und deckt ihn wieder auf. Aus HELLO wird URYYB, und aus URYYB wird wieder HELLO.

## So knackt man sie

Fünfundzwanzig Schlüssel sind nichts. Die {{term:brute-force}} schreibt jede Verschiebung aus, eine pro Zeile. Die einzige Zeile, die nach Sprache aussieht, ist die Lösung. Selbst von Hand dauert das nur ein paar Minuten. Noch schneller ist die {{term:frequency-analysis}}. Such den häufigsten Geheimtextbuchstaben und nimm an, dass er für E steht. Der Abstand zwischen beiden ist der Schlüssel. ROT13 braucht gar keinen Angriff, denn sein Schlüssel ist öffentlich.

Mit Verschiebechiffren beginnt jeder Kurs über Kryptografie. Sie zeigen die beiden Grundideen in reinster Form: einen Schlüssel und einen Angriff, der sucht oder zählt.

## Geschichte

Die Familie ist nach Gaius Iulius Caesar benannt. Laut seinem Biografen Sueton nutzte er in seinen privaten Briefen eine Verschiebung um 3. ROT13 sollte nie geheim sein. Es entstand in den 1980er Jahren im Usenet, um Spoiler und Pointen vor Lesern zu verbergen, die sie noch nicht sehen wollten.
