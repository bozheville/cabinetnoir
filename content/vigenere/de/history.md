# Geschichte der Vigenère-Verschlüsselung

## Die ersten polyalphabetischen Ideen

Mehrere Alphabete im Wechsel zu benutzen war der große Sprung der
Kryptographie in der Renaissance. Um 1467 schlug der italienische
Architekt und Kryptograph Leon Battista Alberti eine Chiffrierscheibe
vor. Sie bestand aus zwei übereinanderliegenden Buchstabenrädern. Er
drehte sie zwischen den Wörtern, damit derselbe Buchstabe nicht immer
gleich verschlüsselt wurde. Einige Jahrzehnte später veröffentlichte der
deutsche Abt Johannes Trithemius die *Tabula recta* in seinem
Kryptographiebuch *Polygraphia* (1508). Das ist die quadratische Tafel
aller 26 Verschiebungsalphabete, die Chiffren nach Vigenère-Art bis
heute nutzen.

## Bellaso, nicht Vigenère

Die Chiffre, die wir heute Vigenère nennen, beschrieb Giovan Battista
Bellaso 1553. Er verband die Tabula recta mit einem leicht zu merkenden
Schlüsselsatz. Außerdem riet er, den Schlüssel oft zu wechseln. 1586
veröffentlichte der französische Diplomat Blaise de Vigenère eine
eigene, stärkere Variante mit Autokey. Die Geschichte hat die Namen
vertauscht: Die einfachere Chiffre mit wiederholtem Schlüssel bekam
Vigenères Namen, und dabei blieb es. (Die Chiffre, die Vigenère
tatsächlich beschrieb, gibt es auf dieser Seite auch. Es ist die
Autokey-Verschlüsselung, eine Stufe darunter auf der Leiter.)

## „Le chiffre indéchiffrable“

Rund drei Jahrhunderte lang galt die Chiffre als *le chiffre
indéchiffrable*, die unentzifferbare Chiffre. Diplomaten nutzten sie
häufig für ihre Korrespondenz. Lange war der Ruf auch verdient: Solange
der Schlüssel so lang wie die Nachricht war und nie wieder benutzt
wurde, greifen die unten beschriebenen Methoden nicht.

## Der Fall der Chiffre

Der wiederholte Schlüssel ist die Schwachstelle. Charles Babbage fand
1854 heraus, wie man den Schlüssel aus englischem Geheimtext gewinnt.
Wahrscheinlich wollte er eine verschlüsselte Zeitungsanzeige knacken.
Veröffentlicht hat er die Methode nie. 1863 veröffentlichte der
preußische Offizier Friedrich Kasiski dasselbe allgemeine Verfahren.
Deshalb trägt der Test mit den wiederholten Folgen seinen Namen. In den
1920er-Jahren machte William Friedmans Koinzidenzindex die Suche nach
der Schlüssellänge zu einer messbaren Größe. Damit wurde die Chiffre zur
Lehrbuchübung.

{{timeline:vigenere}}

## Quellen

- [Alberti-Chiffre bei Wikipedia (englisch)](https://en.wikipedia.org/wiki/Alberti_cipher)
- [Tabula recta bei Wikipedia (englisch)](https://en.wikipedia.org/wiki/Tabula_recta)
- [Vigenère-Verschlüsselung bei Wikipedia (englisch)](https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher)
- [Kasiski-Test bei Wikipedia (englisch)](https://en.wikipedia.org/wiki/Kasiski_examination)
- [Koinzidenzindex bei Wikipedia (englisch)](https://en.wikipedia.org/wiki/Index_of_coincidence)
- David Kahn, *The Codebreakers* (1967), Kapitel über die Chiffren der
  Renaissance.
