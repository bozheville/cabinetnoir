# Die ADFGVX-Chiffre knacken

ADFGVX sollte genau den zwei Angriffen widerstehen, an denen frühere
Feldchiffren gescheitert waren. Gegen die
{{term:frequency-analysis}} half die {{term:fractionation}}. Gegen
Angriffe über wiederkehrende Muster half die
{{term:transposition}}. Trotzdem fiel die Chiffre, und zwar durch eine
der beeindruckendsten Kryptoanalysen des Ersten Weltkriegs. Die
Demo-Aufgabe öffnet den geführten Knacker des Werkzeugs mit einem
echten Geheimtext.

{{challenge:adfgvx-demo}}

## Warum ein Angriff allein nicht reicht

Mit der Fraktionierung allein haben die Geheimtextbuchstaben A D F G V
X keine brauchbaren eigenen Häufigkeiten. Jeder Klartextbuchstabe ist
auf zwei von ihnen verteilt. Mit der Transposition allein sind die
Buchstaben echte fraktionierte Koordinaten, aber durchgemischt. Auch
ihre Einzelhäufigkeiten sind flach. Die Abwehr liegt im Übereinander
beider Schritte. Der Angriff muss sie in der richtigen Reihenfolge
abtragen: erst das Mischen rückgängig machen, dann den Rest lösen.

## Angriff 1: die Spalten wieder zusammensetzen

Um die {{term:transposition}} rückgängig zu machen, musst du
herausfinden, welche Stücke des Geheimtexts im Gitter benachbarte
Spalten waren. Das ist dasselbe Verfahren wie beim Knacker der
Spaltentransposition, das {{term:anagramming}} mit Bigramm-Werten.
Hier sind die verzahnten Paare aber fraktionierte Koordinaten, keine
Buchstaben, also ändert sich das verräterische Zeichen.

Waren zwei Stücke wirklich Nachbarn, passiert beim Verzahnen Folgendes:
Jede Zeilenkoordinate trifft auf die passende Spaltenkoordinate
*desselben* Klartextbuchstabens. Die entstehenden zweibuchstabigen
„Zeichen“ sind echte Buchstaben, mit schiefen, sprachtypischen
Häufigkeiten. Ein Chi-Quadrat-Unabhängigkeitstest auf den
Koordinatenpaaren misst genau diese Bindung. Das Werkzeug nutzt ihn,
um mögliche Schlüssellängen zu ordnen und zusammengehörige Spalten
vorzuschlagen. Nimm die Vorschläge als Hinweise. Bei kurzen
Nachrichten kann eine falsche Anordnung überzeugend aussehen. Der
echte Test ist, ob die nächste Stufe lesbaren Text liefert.

## Angriff 2: das Quadrat als Substitutionsrätsel

Stehen die Spalten an den richtigen Plätzen, sind die Koordinatenpaare
die Buchstaben einer gewöhnlichen monoalphabetischen
{{term:substitution}} über 25 oder 36 Zeichen. Jetzt greift das alte
Werkzeug. Die häufigsten Zeichen sind die häufigsten Buchstaben, und
das {{term:crib}} bestätigt Vermutungen. Jedes bestätigte Zeichen legt
ein Feld des Quadrats fest und schränkt seine Nachbarn in Zeile und
Spalte ein. Der geführte Knacker begleitet diese Stufe mit einem
Häufigkeitsdiagramm, Buchstabenvorschlägen und einer Live-Vorschau.

## Die historische Abkürzung: viel Funkverkehr

Georges Painvins Durchbruch im Frühjahr 1918 kam aus der Menge. Er
hatte Dutzende Nachrichten, verschlüsselt *mit demselben
Tagesschlüssel*. Er verglich sie Spalte für Spalte, Länge gegen Länge.
Gleiche lange Nachrichten mit demselben Schlüssel lagen übereinander
und verrieten in wenigen Tagen die Spaltenreihenfolge. Eine einzelne
kurze Nachricht gab ihm fast nichts. Darum entschied die deutsche
Funkdisziplin, oder ihr Fehlen, die Schlacht stärker als die Chiffre.

## Das Fazit

Der geknackte Funkverkehr half, die deutsche Frühjahrsoffensive 1918
zu stoppen. Die Chiffre selbst war für ihre Zeit solide, die Abläufe
um sie herum waren es nicht. ADFGVX ist bis heute das Lehrbuchbeispiel
für Fraktionierung plus Transposition. Und dafür, wie die
Wiederverwendung eines Schlüssels selbst gute Entwürfe zu Fall bringt.
