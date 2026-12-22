# So funktioniert der Morsecode

## Eine Kodierung, keine Chiffre

Der Morsecode ist das klassische Beispiel für das, was diese Seite eine
{{term:encoding}} nennt. Jeder Buchstabe wird zu einem öffentlichen
Muster, und jeder kann es rückgängig machen. Es
gibt keinen Schlüssel und kein Geheimnis. Der Zweck ist die
*Übertragung*, nicht die Geheimhaltung. Eine Nachricht musste durch
einen Draht, der nur zwischen Klicken und Stille wechseln konnte.

## Die Idee in einem Satz

Jeder Buchstabe wird zu einem kurzen Muster aus zwei Signallängen,
und häufige Buchstaben bekommen kurze Muster. Das kurze Signal heißt
{{term:dot}}, das lange heißt {{term:dash}} und dauert drei Punkte.

## Das Rezept

1. Schlage den Buchstaben in der Tabelle nach. E, der häufigste
   Buchstabe im Englischen, bekommt einen einzigen Punkt, T einen
   einzigen Strich. Z bekommt vier Zeichen.
2. Sende das Muster und mache dann drei Einheiten Pause. So trennst
   du die Buchstaben.
3. Zwischen Wörtern ist die Pause länger, nämlich sieben Einheiten.
   Geschrieben steht dafür der Schrägstrich: `... --- ...` ist ein
   Wort aus drei Buchstaben, `.../---/...` wären drei Wörter aus je
   einem Buchstaben.
4. Jede Ziffer hat ihr eigenes Muster aus fünf Zeichen.

## Ein Rechenbeispiel

{{example:morse-basic}}

SOS ist gerade deshalb berühmt, weil es so billig zu senden ist: drei
Punkte, drei Striche, drei Punkte. Den Rhythmus geben die Pausen
zwischen den Buchstaben.

## Wie das Werkzeug schreibt

Das Werkzeug setzt ein Leerzeichen zwischen Buchstaben und einen
Schrägstrich zwischen Wörter, genau wie oben. Die beiden Auswahlfelder
legen fest, welche Zeichen für Punkt und Strich stehen. Die Kodierung
bleibt gleich, nur die Tinte ändert sich. Beim Dekodieren ist das
Werkzeug großzügig: `.`, `*` und `•` gelten als Punkt, `-`, `_` und `~`
als Strich. So kannst du Morsecode aus jeder Quelle einfügen.

## Warum die Tabelle so aussieht

Die Längen der Buchstaben sind nicht willkürlich. Sie sind eine
Häufigkeitsanalyse aus den 1840er Jahren. Vail zählte die Lettern im
Setzkasten einer Druckerei und gab den häufigsten Buchstaben die
kürzesten Muster. E ist ein Punkt, T ein Strich, Q und Z kosten vier
Zeichen. Eine Nachricht in gewöhnlichem Englisch braucht so einfach
weniger Sendezeit. Dieselbe statistische Einsicht steckt später in
der {{term:frequency-analysis}}, nur zielt sie dort auf das
Kryptogramm statt auf den Draht.
