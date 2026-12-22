# Die Playfair-Verschlüsselung knacken

Die Playfair-Verschlüsselung war die letzte klassische Chiffre mit
echtem Wert im Feld. Sie war auch die erste, die auf eine neue Art der
Statistik erlag: nicht durch Buchstabenhäufigkeiten, sondern durch die
Häufigkeiten von *Paaren*. Diese Seite zeigt, warum die Paarbildung die
alten Angriffe aufhielt und was an ihre Stelle tritt.

{{challenge:playfair-demo}}

## Die Schwäche: Auch Paare haben Gewohnheiten

Die Häufigkeit einzelner Buchstaben hilft hier nicht mehr. Ein E kann
je nach Partner zu einem Dutzend verschiedener Buchstaben werden. Doch
auch Bigramme haben ihre Gewohnheiten: TH, HE, AN, RE und ER überragen
alle anderen englischen Paare. Der Aufbau der Chiffre verstärkt das
Leck noch. Viele Klartextpaare werden zu Geheimtextpaaren mit einem
gemeinsamen Buchstaben. Und die Rechteckregel verknüpft Paare, die sich
nur in einem Buchstaben unterscheiden.

## Angriff 1: Häufigkeitsanalyse mit Bigrammen

1. Sammle {{term:ciphertext}} mit ein paar hundert Paaren.
2. Erstelle eine Häufigkeitstabelle der Bigramme. Ordne die Riesen
   (TH, HE, AN, RE, ON …) den häufigsten Geheimtextpaaren zu.
3. Jede bestätigte Zuordnung legt Buchstaben im Quadrat fest. Jeder
   festgelegte Buchstabe schränkt die Zeilen und Spalten mehrerer
   anderer ein. Das Quadrat setzt sich zusammen wie ein
   Kreuzworträtsel.
4. Mit genug Text fällt das ganze Quadrat. Mit zu wenig Text
   vervielfachen sich die falschen Vermutungen. Deshalb überlebten
   kurze Feldnachrichten.

## Angriff 2: wenn das Schlüsselwort durchsickert

Das Quadrat ist nur so geheim wie sein Schlüsselwort. Im Feld wählten
Menschen diese Wörter: Namen von Einheiten, Ortsnamen, das Codewort der
Woche. Mit einem {{term:crib}} oder einer Vermutung baust du das
mögliche Quadrat und entschlüsselst eine Zeile. Ergibt sie Sinn, ist
der Schlüssel sofort bestätigt. Genau so funktionieren die
Übungsaufgaben.

## Warum das Werkzeug (noch) keinen Knacker hat

Ein Knacker für Bigrammhäufigkeiten braucht einen Löser, der mit
großen Textmengen arbeitet, keine einfache Schleife über Schlüssel. Der
Suchraum der Quadrate (25!) stellt jede Suche im Stil von Caesar in den
Schatten. Spannend ist aber das Weitergeben der Einschränkungen. Das
Werkzeug überlässt das Knacken von Playfair daher dir als Übung. Die
Demo oben zeigt den Ablauf mit einem bekannten wahrscheinlichen Wort.
Die Anleitungen oben zeigen, wo die Statistik ansetzen würde.

## Das Urteil der Geschichte

Die Playfair-Verschlüsselung hielt sich im Feld von 1854 an, bis der
Funk die Textmengen tödlich machte. Der starke Funkverkehr füllte die
Bigrammtabellen. Am Ende des Ersten Weltkriegs war die Chiffre für
ernsthafte Gegner durchschaubar. Ihr Erbe ist das Bigramm selbst: die
Idee, dass Buchstaben vor der Substitution zu gruppieren die Arbeit des
Analytikers vervielfacht. Jede spätere Chiffre mit zwei oder vier
Quadraten und sogar die Walzenmaschinen bauen darauf auf.
