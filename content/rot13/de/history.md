# Geschichte von ROT13

## Entstanden im Usenet

ROT13 hat kein Kryptograph erfunden. Es entstand im frühen Internet.
In den 1980er Jahren brauchte das Diskussionsnetz Usenet einen Weg,
anstößige Witze und Spoiler zu Filmen oder Büchern zu posten. Wer nur
durchscrollte, sollte sie nicht verdorben bekommen: Der Text sollte da
sein, aber nicht aus Versehen lesbar. Eine feste Caesar-Verschiebung
um 13 lag nahe. Die Newsgroup `net.jokes` machte sie zur Konvention.

## Warum 13 und nicht 3

Dafür gibt es zwei praktische Gründe. Erstens ist 13 selbstinvers:
Derselbe Schritt verbirgt und enthüllt. Leser kamen also mit einem
Befehl aus, oder mit einem Blick auf eine gedruckte Scheibe. Zweitens
rückt 13 jeden Buchstaben von seinem Platz. Bei einem Alphabet mit
gerader Länge gibt nur die halbe Umdrehung jedem Buchstaben einen
anderen Partner. So verrät sich kein Buchstabe, indem er stehen
bleibt.

## Ein Werkzeug, kein Geheimnis

In den 1980er und 1990er Jahren wurde ROT13 Teil der Netiquette:
Spoilerwarnungen, Rätselhinweise, Pointen, sogar Antworten auf
Quizfragen. Unix bekam einen Befehl `rot13`, Newsreader bauten ihn
ein. Sicherheitsfachleute nennen ROT13 als Paradebeispiel dafür, dass
*Verschleierung keine Verschlüsselung ist*. Rätselautoren halten aus
genau demselben Grund daran fest.

## Es dreht sich weiter

Jahrzehnte später dreht sich die Scheibe immer noch. Logs der
Certificate Transparency verbergen Hostnamen in ROT13, Geocaching-Rätsel
nutzen es, und fast jeder Programmieranfänger schreibt sein eigenes
ROT13 als frühe Übung. Der älteste Pointenverstecker im Internet ist
auch der langlebigste.

{{timeline:rot13}}
