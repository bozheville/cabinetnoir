# Die Gartenzaun-Chiffre knacken

Die Gartenzaun-Chiffre ist eine {{term:transposition}} mit einem
Schlüssel aus zwei Zahlen: der Schienenzahl und dem Versatz. Langsam
analysieren musst du hier nichts. Der ganze Angriff besteht darin,
*Einstellungen auszuprobieren*. Der Assistent im Reiter
„Kryptoanalyse“ fasst das in einem Schieberegler zusammen.

{{challenge:railFence-demo}}

## Die Schwäche: ein Schlüsselraum, den du im Kopf behältst

Höchstens zehn Schienen und eine Handvoll Versätze: Das sind insgesamt
ein paar Dutzend Einstellungen, jede auf einen Blick prüfbar. Einen
Statistikkurs brauchst du nicht. Die einzige Frage ist, bei welcher
Einstellung sich die Zeilen wie Englisch lesen. Deshalb ist der
Gartenzaun der Einstieg ins Knacken von Transpositionen. Das
*Verschieben, bis es sich liest* ist dieselbe Fähigkeit, die der
Knacker für die Spaltentransposition verlangt, nur ohne den schweren
Teil.

## Der Assistent Schritt für Schritt

1. **Verschieben.** Bewege den Regler für die Schienenzahl und den für
   den Versatz. Der Zaun wird bei jeder Stufe neu gezeichnet, der
   Klartextkandidat aktualisiert sich sofort. Falsche Einstellungen
   zeigen verwürfelte Zeilen, die richtige zeigt Wörter.
2. **Die Anzeige beobachten.** Jede Einstellung wird danach bewertet,
   wie englisch ihr Klartext aussieht. Das ist ein Verwandter der
   {{term:frequency-analysis}}, nur mit Bigrammen: TH, HE und IN
   bringen viele Punkte, sinnlose Paare keine. Die Anzeige ist ein
   Maßstab, kein Orakel. Bei sehr kurzen Texten kann eine falsche
   Einstellung besser abschneiden als die richtige. Am Ende entscheidet
   dein Auge.
3. **Fertig.** „Ergebnis übernehmen“ bringt Schienen und Versatz in
   den Reiter „Werkzeug“, der die Nachricht entschlüsselt. Die
   Einstellung ist der ganze Schlüssel.

Das Werkzeug verschiebt nie für dich. Die Stufe „Leicht“ markiert, wo
die Anzeige am höchsten ist. Das ist ein Hinweis, kein Klick, denn das
Finden ist die eigentliche Lektion.

## Wo das nicht mehr funktioniert

Mehr Schienen machen das Bild unübersichtlicher, die Chiffre aber nicht
stärker. Der Schlüsselraum wächst nur linear, und der Lesetest bleibt
sofort erledigt. Die doppelte Transposition und das Spaltengitter sind
die natürlichen nächsten Schritte. Beide verhindern die Abkürzung
„jede Einstellung probieren“, und beide warten in den späteren
Kapiteln dieser Leiter.
