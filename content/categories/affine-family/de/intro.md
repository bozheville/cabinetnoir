## Was die Familie verbindet

Eine affine Chiffre behandelt das Alphabet als Zahlen von 0 bis 25 und schickt jeden Buchstaben entlang einer Geraden. Sie multipliziert mit einer Zahl, addiert eine zweite und beginnt nach 25 wieder bei 0. Das nennt man {{term:modular-arithmetic}}. Die Regel lautet E(x) = a·x + b mod 26. Der Multiplikator darf keinen Teiler mit 26 gemeinsam haben. Also taugen nur 12 Werte für a, und insgesamt gibt es 312 Schlüssel.

## So funktionieren affine Chiffren

Mit a = 5 und b = 8 wird H (7) zu 5·7 + 8 = 43. Und 43 mod 26 ist 17: der Buchstabe R. Aus HELLO wird RCLLA. Zum Entschlüsseln läuft die Gerade rückwärts, mit dem Kehrwert von 5. Das ist 21, denn 5·21 = 105 lässt beim Teilen durch 26 den Rest 1.

[Atbasch](/encoder/atbash/learn) ist die Gerade, die bergab läuft: a = 25 und b = 25 schicken A zu Z, B zu Y und so weiter. Aus HELLO wird SVOOL. Wie ein Spiegel macht Atbasch sich selbst rückgängig. Auf der Seite zur [Affinen Chiffre](/encoder/affine/learn) wählst du jedes gültige Paar, und die Caesar-Verschiebung ist einfach der Fall a = 1.

## So knackt man affine Chiffren

312 Schlüssel sind im Nu durchprobiert, die {{term:brute-force}} geht also immer. Von Hand ist es schneller, zwei Buchstaben zu raten. Stehen die häufigsten Geheimtextbuchstaben für E und T, liefern zwei Gleichungen direkt a und b. Der [Knacker für die Affine Chiffre](/encoder/affine/cryptanalysis) zeigt beide Wege. Atbasch hat nur einen Schlüssel und braucht gar keinen Angriff.

## Geschichte

Atbasch ist das älteste Mitglied. Der Talmud schreibt seine Buchstabenpaare aus. Jüdische Kommentatoren lesen *Scheschach*, einen Namen für Babylon im Buch Jeremia, als Atbasch-Form seines hebräischen Namens. Die allgemeine affine Chiffre hat keinen einzelnen Erfinder. Sie ergibt sich von selbst, sobald man die Caesar-Verschiebung als Addition sieht.
