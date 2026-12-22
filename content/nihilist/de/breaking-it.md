# Die Nihilisten-Chiffre knacken

Zwei Schlüssel, zwei Schwächen. Der Assistent im Reiter
„Kryptoanalyse“ führt dich in vier Schritten durch den Angriff. Diese
Seite erklärt, worauf jeder Schritt achtet.

{{challenge:nihilist-demo}}

## Die Schwäche: Der Schlüssel wiederholt sich, das Quadrat begrenzt

Zwei Tatsachen erledigen die ganze Arbeit. Erstens wiederholt sich der
{{term:additive-key}}. Summen an derselben Schlüsselposition teilen
also seine Verzerrung, und die Folge hat eine {{term:key-length}}, die
du finden kannst. Zweitens liegt jede Koordinatenziffer zwischen 1 und
5. Eine Schlüsselzahl ist also nur plausibel, wenn nach dem Abziehen
von *jedem* Wert ihrer Spalte beide Ziffern zwischen 1 und 5 bleiben.
Eine falsche Ziffer, und der Wert fällt aus dem Quadrat.

## Der Assistent Schritt für Schritt

1. **Schlüssellänge.** Das Werkzeug schneidet die Zahlenfolge bei
   jeder möglichen Periode in Teiltexte. Es misst, wie stark sich jeder
   Teiltext häuft, also die Zahlenversion vom
   {{term:index-of-coincidence}}. Dazu zählt es, wie oft kurze
   Zahlenfolgen im Abstand des Schlüssels wiederkehren. Wähle eine
   Karte. Der Wert ist ein Hinweis, keine Antwort.
2. **Jede Schlüsselzahl festlegen.** Eine Spalte nach der anderen: Du
   probierst Schlüsselzahlen (zwei Ziffern, jede von 1 bis 5), und
   jeder Wert der Spalte stimmt ab. Grün heißt, die Subtraktion bleibt
   im Quadrat, rot heißt, sie fällt heraus. Auf „Leicht“ sind Zahlen,
   die zu keinem Wert passen, schon vorher ausgegraut. Auf „Schwer“
   siehst du nur Rot und Grün nach jedem Versuch. Keine Spalte wird für
   dich ausgefüllt.
3. **Das Quadrat wieder aufbauen.** Steht der Schlüssel fest, ziehst
   du ihn ab. Die Folge fällt auf einfache Polybios-Koordinaten zurück,
   `11` bis `55`. Das ist eine reine {{term:substitution}}, also
   übernimmt die gemeinsame Zuordnungstafel. Ordne Buchstaben nach
   Häufigkeit zu, beobachte den entstehenden Klartext und nimm alles
   zurück, was nicht passt. Das Quadrat neben der Tafel füllt sich
   dabei.
4. **Fertig.** Das gefundene Quadrat (und sein Schlüsselwort, falls es
   eines hat) und der additive Schlüssel gehen mit „Ergebnis
   übernehmen“ in den Reiter „Werkzeug“.

## Warum der zweistufige Angriff funktioniert

Keine Stufe allein entscheidet, aber jede verkleinert die Suche der
anderen. Die Grenze des Quadrats macht aus 25 möglichen
Schlüsselzahlen pro Spalte eine Handvoll. Ist der Schlüssel weg, bleibt
eine Häufigkeitszählung wie aus dem Lehrbuch. Es ist dasselbe Teile und
herrsche wie beim Knacker der Vigenère-Verschlüsselung: erst die
Periode finden, dann jeden Teiltext angreifen. Nur bestehen die
Teiltexte hier aus Zahlen statt Buchstaben.
